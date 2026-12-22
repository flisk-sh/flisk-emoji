# 0001. This repository is the one source of Flisk icons

Status: Accepted (2026-12-22). Points 2 and 3 are replaced by [0003](0003-icons-are-delivered-from-here.md).

## Context

Each Flisk product should look the same everywhere. It did not:

- Flisk Inference got a new icon here on 2026-11-24. The menu of flisk.si kept the old one, and so did the Flisk Learn books. Build Me an App also differed.
- 14 product icons were only in flisk-sh/flisk.si, and never came here.
- Ship, Login and Connectors had no shared icon, so the books drew their own.

The files were copied by hand, and nothing noticed when a copy was old.

## Decision

1. **`apps/` holds the official icon of every product, and `kinds/` the general ones.** A new or changed icon starts here, with its PNG files and its README row. The check in this repository fails without them.
2. **Others copy with a script, never by hand.** flisk-sh/flisk.si runs `scripts/sync-icons.mjs`. flisk-sh/learn takes the icons from flisk.si with `scripts/sync-content.mjs`.
3. **The CI of flisk.si compares its copies with this repository,** and fails when one is different or missing here.
4. **Nobody draws a product icon in a page or a book.** If one is missing, add it here first.

## Considered options

- **flisk-sh/flisk.si as the source.** Rejected: the icons here are newer, and they also come as PNG files for Slack, Discord and READMEs.
- **The icon in each product's own code.** Rejected: about 15 of them differ from the shared icon, and some products share the same one.
- **Load the icons from this repository on each page.** Rejected: every Flisk page would then depend on a second site.

## Consequences

Good: one change here, then one sync, and the menu and the books agree.

Bad: when an icon changes here, the CI of flisk.si fails until somebody runs the sync there. The small icon in the browser tab comes from each product's own code and can still differ; changing those is separate work.
