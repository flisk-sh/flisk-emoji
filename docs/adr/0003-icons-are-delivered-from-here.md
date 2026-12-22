# 0003. Icons are delivered from this repository to every product

Status: Accepted (2026-12-22). Replaces point 2 and 3 of [0001](0001-one-source-for-icons.md).

## Context

One new icon had to be changed by hand in many places: flisk.si, the product's website, its browser tab icon, its phone icon, and the Mac app. FliskOS, Flisk Code, Flisk Browser, Flisk Control and Run My Agents each built their Mac icon with their own script from their own copy. Some places were always forgotten.

## Decision

1. **This repository builds every file an app or a website needs:** SVG, PNG, `.icns` for macOS, `.ico` for Windows and browser tabs, the phone icon, and a code file (`icon.js` or `icon-set.ts`) for a site that keeps its images in its code. A site never has to build an icon after a delivery. The files for other repositories are in `out/`.
2. **`consumers.json` says who gets what:** for each repository, the path there and the file here. Adding a product or a new place is a change to this one list.
3. **GEL delivers.** The `icons` producer of the GEL job "Batch org changes" compares each listed path with this repository every 6 hours, and opens a pull request where one is old. It merges by itself when all checks pass.
4. **A product keeps the delivered file and reads it.** It does not draw the icon again in its code, does not convert it, and does not load it from another site.
5. **Each new icon starts here.** A copy that somebody edits in a product is replaced by the next delivery.

`node scripts/deliver.mjs <repository> <folder>` does the same copy on a laptop, for a first setup or a try.

## Considered options

- **Each page loads the icon from one address.** Rejected: every product would stop showing its icon when that address is down, it costs requests, and a Mac app needs the file at build time.
- **A package (npm).** Rejected: most products have no build step, and the Swift apps and Jekyll sites cannot use it.
- **Each repository downloads the icon when it builds.** Rejected: a build would then need the network, and an old build could not be repeated.
- **A sync script in each repository.** Rejected: somebody has to run it. This is what ADR 1 had.

## Consequences

Good: change one drawing here, and within a few hours the websites and Mac apps have it, with their own tests run first.

Bad: a Mac app shows the new icon only after its next release. A product that still has its icon inside its code must be changed once to read a file before it can be added to the list. If the tests of a product fail, its pull request waits.
