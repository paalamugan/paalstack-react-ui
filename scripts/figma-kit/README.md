# Figma design kit, generated from the code

The library is the source of truth. This folder turns its real tokens into a
Figma variable set, so the design file cannot drift from `base.css` by hand.

```
packages/ui/src/styles/base.css     light + dark values
packages/ui/src/styles/theme.css    radius scale, spacing, breakpoints, fonts
        |
        +-- tokens.generated.json   every token, both modes, hex, contrast ratios
        +-- plugin/                 local Figma plugin that builds the collections
        +-- tokens-preview.html     swatch sheet + contrast table, open in a browser
```

## Run it

```bash
pnpm figma:tokens          # regenerate everything, prints the token table and the QA report
pnpm figma:tokens:test     # run the generated plugin against a mock of the Figma API
node scripts/figma-kit/generate.mjs --quiet   # summary only
```

Regenerate after any change to `base.css` or `theme.css`. Commit the output with
the change, so a token edit and its Figma values land in one diff.

## Load it into Figma

1. Open Figma desktop (the browser cannot import a local plugin).
2. Plugins, Development, Import plugin from manifest. Pick
   `scripts/figma-kit/plugin/manifest.json`.
3. Open the file the kit should live in, then Plugins, Development,
   PaalStack Design Kit.
4. The plugin reports what it did. Re-running updates values in place and never
   duplicates, so it is safe to run after every token change.

On a paid plan it builds one collection, `PaalStack Design Kit`, with `Light`
and `Dark` modes. On Starter, where a collection has exactly one mode, it falls
back to two collections, `PaalStack Design Kit` and `PaalStack Design Kit
(Dark)`, the second holding only the colours that change. Bind the light one for
light frames and the dark one for dark frames. When the team moves to
Professional, delete those two collections first, then re-run: the plugin will
build the single collection with real modes.

## What is carried, and what is not

Carried: 52 colour tokens, the radius scale, the spacing values, the five
breakpoints, and the font stacks. Figma gets unrounded colour floats, so the
swatches match what the browser paints, not an 8-bit copy of it.

Not carried: shadows. A Figma variable cannot hold a `box-shadow`, so the eight
presets in `theme.css` are listed in the report for hand-built effect styles.
`--shadow-color` does come across, since it is a colour.

## The QA gate

`generate.mjs` exits 1 when a text-on-surface pair that must reach 4.5:1 does
not. That gate is deliberate: it is the same rule the library's own AA tests
enforce, and it runs before the design file can quietly disagree with the code.
Muted text on a tint is measured and reported but not gated, because that
combination is accepted and handled by stepping the text up to `foreground`.

The gate measures three kinds of pair: page surfaces (`foreground` on
`background`, `card`, `popover`), text on a full-strength tint, and the alert
tints measured the way `Alert.tsx` builds them, since that component is the only
consumer of the `-soft` family. Alert builds its surface as
`bg-<variant>-soft` at 30% opacity over the page, so the composite is what gets
measured, not the tint on its own. The blend happens in gamma-encoded sRGB because
that is what CSS does; a linear-light blend reports surfaces the browser never
paints (checked against Chrome: `rgba(27,33,65,.3)` over `#020817` paints
`#090f24`).

Current state, from the last run: 78 variables (60 colour, 18 scale), 46 of 60
colours differing between light and dark, 33 of 33 gated pairs passing.

The palette pass cleared the last of the failures:

- `--primary-soft` and `--tertiary-soft` were copies of their light values in dark.
  They now follow the `-soft` family at `oklch(0.26 _)`, taking `foreground` on
  them from 1.42:1 and 1.33:1 to 15.8:1 and 15.9:1.
- `--destructive`, `--success` and `--info` sit at the lightest lightness that
  still carries white text at 4.5:1, in both modes. White on the old fills read
  3.92 / 3.10 / 4.23 in light and 3.07 / 2.41 / 2.85 in dark.
- `--warning-foreground` is dark in both modes. White on `#fba100` read 2.01:1.
- `--sidebar-primary-foreground` is dark in dark mode, where near-white text on
  the light blue fill read 1.72:1.
- the `-soft-fg` family is new: primary, secondary, tertiary, info, success,
  warning and danger each get a text colour sized for their tint. A tint and the
  strong token it derives from cannot be both a fill and its own readable text,
  which is why the alerts had no correct value to point at. `Alert` now uses
  `text-<variant>-soft-fg` on its soft variants, and all seven measure 5.0:1 or
  better in both modes.

## Colour conversion

`oklch()` is converted with the CSS Color 4 OKLab matrices and clamped into
sRGB. Five tokens sit outside sRGB and are clamped (`--info-soft`,
`--destructive-soft`, `--danger-soft`, `--warning`, `--warning-soft`); the report
prints the overflow per token. Values were checked against Chrome's own rendering of the
same strings, 104 light and dark values, all within one 8-bit step, and Figma
receives the unrounded float so the difference never reaches the design file.
