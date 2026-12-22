# 0002. Every Flisk icon is an object of colour and glass

Status: Accepted (2026-12-22). Adds to [0001](0001-one-source-for-icons.md).

## Context

The icons were made one by one. They had different tiles, colours and line widths, so together they did not look like one family. The owner saw more than 20 styles, among them the ring of Flisk Control and Flisk Browser on every icon, plain black lines, and glass tiles with a white sign, and chose this one.

## Decision

1. **An icon is an object, not a sign in a box.** Ship is a boat, Maps is a pin in a map, GEL is a shield.
2. **It has two or three parts:** one or more solid coloured shapes, one part of frosted glass in front that shows the colour softly, and sometimes a small detail on the glass.
3. **Colours come from one palette** of six pairs: sun, rose, violet, blue, teal, green. Only Flisk Browser and Flisk Control have the full colour wheel.
4. **Three looks of the same drawing:** on a white tile (the normal one), on a black tile (`dark/`), and without a tile (`small/`), which is for 40 pixels and less, on light and dark pages.
5. **The drawings are code,** in `design/icons.mjs`. `node scripts/build-icons.mjs` makes every file from them. Nobody edits an SVG or PNG by hand, and CI fails when a file does not match its drawing.
6. **An icon must be readable at 24 pixels** in the `small` look. No words. Two products do not share a drawing.

The Flisk bolt and the logos of other companies (`providers/`) do not change.

## Considered options

- **The colour ring of Control and Browser on every icon.** Rejected: at a small size all products look the same.
- **A shiny tile with a white line sign.** Rejected: it looks like an old phone.
- **Plain black line signs.** Rejected for product icons: clean, but nothing in them says Flisk. They are still right for buttons and menus inside a page.

## Consequences

Good: one family, a new icon is one line of code, and a change of style is one change for all.

Bad: people must learn 97 new icons at once. The glass needs SVG filters, so a tool that cannot draw them must use the PNG files.
