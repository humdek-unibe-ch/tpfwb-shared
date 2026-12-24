#!/usr/bin/env node
/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

/**
 * Fail a pull request when a shipped package has a known high or critical hole
 * (D373). One home for npm and Composer.
 *
 * Usage:
 *   node package-audit.mjs --manager npm --directory . --exceptions <file> [--report <saved audit json>]
 *   node package-audit.mjs --manager composer --directory . --exceptions <file>
 *
 * Exit codes: 0 none open and none expired, 1 open advisory or expired exception, 2 usage, I/O, not JSON or an audit that did not run.
 */

import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const GHSA_RE = /GHSA-[0-9a-z]{4}-[0-9a-z]{4}-[0-9a-z]{4}/i;

function failUsage(message) {
    process.stderr.write(`${message}\n`);
    process.exit(2);
}

function readArg(argv, name) {
    const index = argv.indexOf(name);
    if (index === -1) {
        return undefined;
    }
    return argv[index + 1];
}

function todayUtc() {
    return new Date().toISOString().slice(0, 10);
}

function lastPathPart(url) {
    if (typeof url !== 'string' || url === '') {
        return '';
    }
    const trimmed = url.replace(/\/+$/, '');
    const parts = trimmed.split('/');
    return parts[parts.length - 1] ?? '';
}

function ghsaFrom(value) {
    if (typeof value !== 'string') {
        return null;
    }
    const match = GHSA_RE.exec(value);
    return match ? match[0] : null;
}

function composerId(advisory) {
    const fromLink = ghsaFrom(advisory.link);
    if (fromLink) {
        return fromLink;
    }
    const sources = Array.isArray(advisory.sources) ? advisory.sources : [];
    for (const source of sources) {
        const fromRemote = ghsaFrom(source?.remoteId) ?? ghsaFrom(source?.name);
        if (fromRemote) {
            return fromRemote;
        }
        if (typeof source === 'string') {
            const fromString = ghsaFrom(source);
            if (fromString) {
                return fromString;
            }
        }
    }
    return typeof advisory.advisoryId === 'string' ? advisory.advisoryId : '';
}

function npmFixedIn(viaItem, vulnerability) {
    const fix = viaItem.fixAvailable ?? vulnerability?.fixAvailable;
    if (fix && typeof fix === 'object' && typeof fix.version === 'string') {
        return fix.version;
    }
    return 'no fix';
}

function collectNpm(report) {
    const advisories = [];
    const vulnerabilities = report?.vulnerabilities;
    if (!vulnerabilities || typeof vulnerabilities !== 'object') {
        return advisories;
    }
    for (const [packageName, vulnerability] of Object.entries(vulnerabilities)) {
        const via = Array.isArray(vulnerability?.via) ? vulnerability.via : [];
        for (const item of via) {
            if (!item || typeof item !== 'object') {
                continue;
            }
            advisories.push({
                id: lastPathPart(item.url),
                package: typeof item.name === 'string' && item.name !== '' ? item.name : packageName,
                severity: typeof item.severity === 'string' ? item.severity : (vulnerability.severity ?? ''),
                title: typeof item.title === 'string' ? item.title : '',
                fixedIn: npmFixedIn(item, vulnerability),
            });
        }
    }
    return advisories;
}

function collectComposer(report) {
    const advisories = [];
    const groups = report?.advisories;
    if (!groups || typeof groups !== 'object') {
        return advisories;
    }
    for (const [packageName, items] of Object.entries(groups)) {
        const list = Array.isArray(items) ? items : [];
        for (const item of list) {
            if (!item || typeof item !== 'object') {
                continue;
            }
            const severity = item.severity == null || item.severity === '' ? 'high' : String(item.severity);
            advisories.push({
                id: composerId(item),
                package: typeof item.packageName === 'string' && item.packageName !== '' ? item.packageName : packageName,
                severity,
                title: typeof item.title === 'string' ? item.title : '',
                fixedIn: typeof item.fixedIn === 'string' && item.fixedIn !== '' ? item.fixedIn : 'no fix',
            });
        }
    }
    return advisories;
}

function isHighOrCritical(severity) {
    const value = String(severity).toLowerCase();
    return value === 'high' || value === 'critical';
}

function uniqueHigh(advisories) {
    const seen = new Set();
    const kept = [];
    for (const advisory of advisories) {
        if (!isHighOrCritical(advisory.severity)) {
            continue;
        }
        const key = `${advisory.id}\0${advisory.package}`;
        if (seen.has(key)) {
            continue;
        }
        seen.add(key);
        kept.push(advisory);
    }
    return kept;
}

function loadExceptions(file) {
    if (!existsSync(file)) {
        return [];
    }
    let parsed;
    try {
        parsed = JSON.parse(readFileSync(file, 'utf8'));
    } catch {
        failUsage(`exceptions file is not JSON: ${file}`);
    }
    if (!Array.isArray(parsed)) {
        failUsage(`exceptions file must be a JSON array: ${file}`);
    }
    parsed.forEach((entry, index) => {
        if (!entry || typeof entry !== 'object') {
            failUsage(`exceptions[${index}] is not an object`);
        }
        if (typeof entry.reason !== 'string' || entry.reason.trim() === '') {
            process.stderr.write(`exceptions[${index}] needs a reason\n`);
            process.exit(2);
        }
        if (typeof entry.until !== 'string' || !DATE_RE.test(entry.until) || Number.isNaN(Date.parse(`${entry.until}T00:00:00Z`))) {
            process.stderr.write(`exceptions[${index}] needs until as YYYY-MM-DD\n`);
            process.exit(2);
        }
        if (typeof entry.id !== 'string' || entry.id === '' || typeof entry.package !== 'string' || entry.package === '') {
            failUsage(`exceptions[${index}] needs id and package`);
        }
    });
    return parsed;
}

function parseJson(text, source) {
    try {
        return JSON.parse(text);
    } catch {
        const snippet = text.slice(0, 300);
        process.stderr.write(`${source} is not JSON: ${snippet}\n`);
        process.exit(2);
    }
}

/**
 * A failed audit also answers JSON (npm: `{ "error": … }` when the registry or the lockfile is missing), without the
 * list of holes. Reading that as "no holes" would turn the gate green without a check.
 */
function requireAuditResult(report, manager) {
    const list = manager === 'composer' ? report?.advisories : report?.vulnerabilities;
    if (report?.error || !list || typeof list !== 'object') {
        failUsage(`${manager} audit did not run: ${JSON.stringify(report).slice(0, 300)}`);
    }
}

function runAudit(manager, directory) {
    const isWin = process.platform === 'win32';
    const command = manager === 'composer'
        ? (isWin ? 'composer.bat' : 'composer')
        : (isWin ? 'npm.cmd' : 'npm');
    const args = manager === 'composer'
        ? ['audit', '--locked', '--no-dev', '--format=json']
        : ['audit', '--omit=dev', '--json'];
    const result = spawnSync(command, args, {
        cwd: directory,
        encoding: 'utf8',
        shell: isWin,
    });
    const text = `${result.stdout ?? ''}${result.stderr && !result.stdout ? result.stderr : ''}`;
    if (!text.trim()) {
        const fallback = `${result.stdout ?? ''}${result.stderr ?? ''}`;
        process.stderr.write(`audit produced no JSON: ${fallback.slice(0, 300)}\n`);
        process.exit(2);
    }
    return text;
}

function main() {
    const argv = process.argv.slice(2);
    const manager = readArg(argv, '--manager');
    const directory = readArg(argv, '--directory') ?? '.';
    const exceptionsFile = readArg(argv, '--exceptions') ?? path.join('.github', 'audit-exceptions.json');
    const reportFile = readArg(argv, '--report');

    if (manager !== 'npm' && manager !== 'composer') {
        failUsage('usage: node package-audit.mjs --manager npm|composer --directory . --exceptions <file> [--report <saved audit json>]');
    }

    const raw = reportFile
        ? (existsSync(reportFile) ? readFileSync(reportFile, 'utf8') : failUsage(`report file not found: ${reportFile}`))
        : runAudit(manager, directory);
    const report = parseJson(raw, reportFile ?? `${manager} audit`);
    requireAuditResult(report, manager);
    const collected = manager === 'composer' ? collectComposer(report) : collectNpm(report);
    const high = uniqueHigh(collected);
    const exceptions = loadExceptions(exceptionsFile);
    const today = todayUtc();

    const used = new Set();
    let failed = false;

    for (const advisory of high) {
        const match = exceptions.find((entry, index) => {
            if (entry.id === advisory.id && entry.package === advisory.package) {
                used.add(index);
                return true;
            }
            return false;
        });
        if (match && match.until >= today) {
            continue;
        }
        const fixedIn = advisory.fixedIn && advisory.fixedIn !== '' ? advisory.fixedIn : 'no fix';
        process.stdout.write(
            `${advisory.severity} ${advisory.package}: ${advisory.title} (${advisory.id}), fixed in ${fixedIn}\n`,
        );
        failed = true;
    }

    exceptions.forEach((entry, index) => {
        if (entry.until < today) {
            process.stdout.write(`remove or renew: ${entry.id}\n`);
            failed = true;
            return;
        }
        if (!used.has(index)) {
            process.stdout.write(`remove or renew: ${entry.id}\n`);
        }
    });

    process.exit(failed ? 1 : 0);
}

main();
