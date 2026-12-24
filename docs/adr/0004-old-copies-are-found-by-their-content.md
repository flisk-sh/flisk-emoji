# 0004. Forgotten copies of an old icon are found by their content

Status: Accepted (2026-12-24). Adds to [0003](0003-icons-are-delivered-from-here.md).

## Context

`consumers.json` lists who gets which icon, and GEL keeps those paths current. On 2026-12-24 a scan of all 127 repositories compared every icon file with this repository and its history. The listed paths were right. The places nobody had listed were not:

- flisk.sh (`website`) still showed 43 old product, page and example icons, and its browser tab too.
- chat had three old marks as files and nine more inside `src/icons.js`.
- The OpenAI plugin listings, the video tool and five small checkers had old or home-made icons.
- Flisk Business had an icon in this style that was drawn in flisk.si and never came here.

A design system made that day from chat took its marks from those old copies. So a list alone is not enough: whoever copies a file by hand is, by definition, not on it.

## Decision

1. **Every place that was found is now in `consumers.json`.** Eleven missing icons are drawn here.
2. **This repository remembers what it replaced.** `out/old.json` has the git blob id of each retired SVG and PNG, and the path that took its place. `scripts/build-icons.mjs` adds to it by itself.
3. **GEL looks for those ids in every repository,** listed or not. A file with the exact content of a retired icon is replaced in the same pull request as the other icons.
4. **`list` in `consumers.json` delivers several icons as one code file,** for a site such as chat that puts them into its page.

## Considered options

- **Only a longer list.** Rejected: it was the list that had gaps.
- **Compare how icons look.** It would also find redrawn and resized copies, but needs rendering and a person to judge each match.
- **A check in each repository that forbids icon files.** Rejected: other companies' logos and pictures are files too.

## Consequences

Good: an old copy lives at most about six hours after GEL sees it, wherever it is.

Bad: it finds exact copies only. An old icon that was resized, converted, or pasted into code is still invisible; for those the rule stays "read the delivered file" (0003, point 4).

Left alone on purpose: the Flisk bolt, line signs for buttons and menu bars, other companies' logos, and the made-up brands of the example apps.
