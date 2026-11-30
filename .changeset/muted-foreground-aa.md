---
'@paalstack/react-ui': patch
---

Darken `--muted-foreground` in light mode so muted text passes AA on the muted band.

The pair measured 4.34:1 as shipped: `#64748b` on `#f1f5f9`. That is under 4.5, and
it is the most common pairing in the new section kit, where every tinted band puts
its description and footnote in muted grey. The token is now `oklch(0.538 0.041
257.44)`, `#5f6f86`, which measures 4.67:1 on `--muted` and 5.12:1 on `--card`.

The Figma token gate treated `muted-foreground` on `muted` as informational, which
is how a failing pair shipped in the first place. It is now a must-pair, and the
kit reports 35 of 35 gated pairs passing.
