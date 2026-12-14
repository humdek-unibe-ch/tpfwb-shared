<!--
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
-->

# Brand icon

Master brand icon files for TPF Workbench (decision D297).

| File | Use |
| --- | --- |
| `icon.svg` | Light backgrounds, favicon, and the source for the mobile app icons |
| `icon-negative.svg` | Dark backgrounds (white outline) |

To change the icon: replace the file with a new SVG whose line 1 is the `<?xml` declaration and whose SPDX comment comes after it. Keep the file name. Bump the shared package version and publish (`docs/developer/release-and-versioning.md`). Then run `npm run brand:sync` in `tpfwb-frontend` and `tpfwb-mobile` and pin the new shared version there.
