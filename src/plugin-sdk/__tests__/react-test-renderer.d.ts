/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

declare module 'react-test-renderer' {
    import type { ReactElement } from 'react';

    export interface ReactTestRenderer {
        unmount(): void;
    }

    export function act(callback: () => void): void;
    export function create(element: ReactElement): ReactTestRenderer;

    const TestRenderer: {
        act: typeof act;
        create: typeof create;
    };

    export default TestRenderer;
}
