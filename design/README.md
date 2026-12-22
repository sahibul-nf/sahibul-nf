# Design system — Sahibul NF

One family, distinct accents. Shared tokens for the portfolio and every product (Nourdaily, hiQuran, PukatFlow, BonkBytes).

| File | What it is |
| --- | --- |
| [`DESIGN.md`](./DESIGN.md) | The contract: colours, type, spacing, radius, components, do's and don'ts. Same format as the Stitch `design.md` references. |
| [`tokens.json`](./tokens.json) | Single source of truth for values. |
| [`build-tokens.mjs`](./build-tokens.mjs) | Compiles tokens to CSS variables and a Flutter `ThemeData`. |
| `dist/flutter/brand_tokens.dart` | Generated: `BrandColors`, `BrandSemantic`, `BrandSpacing`, `BrandRadius`, `BrandType`, `BrandAccent(s)`, `BrandTheme`. |
| [`../flutter/sahibul_ui`](../flutter/sahibul_ui) | Flutter package built on these tokens: `BrandButton`, `BrandCard`, `BrandBadge`, `BrandInput`, `BrandEmptyState`, `BrandSectionHeader`, `showBrandSheet`, plus an `example/` gallery. |

## Change a token

1. Edit `tokens.json`.
2. Run `node design/build-tokens.mjs` from the repo root (the site's `npm run build` does this for you).
3. Never edit `site/src/styles/tokens.css` or `dist/flutter/brand_tokens.dart` by hand.

## Web usage (Tailwind v4)

```html
<!-- semantic tokens, theme-aware: preferred -->
<section class="bg-canvas text-text border border-border">…</section>
<a class="text-accent hover:text-accent-hover">…</a>
<span class="bg-accent-soft text-accent-hover rounded-pill">Live</span>

<!-- legacy palette aliases, light-only: kept so old markup keeps working -->
<h1 class="text-ink">…</h1>
```

Typography utilities come from the same file: `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-h4`, `text-body-lg`, `text-body`, `text-body-sm`, `text-label`, `text-overline`, `text-mono`.

Dark theme is opt-in: add `data-theme="dark"` (or `data-theme="auto"` to follow the OS) to `<html>`.

Product accents are CSS variables: `--product-nourdaily-accent`, `--product-hiquran-accent`, `--product-pukatflow-accent`, `--product-bonkbytes-accent`, each with `-accent-strong` and `-surface`.

## Flutter usage

```dart
MaterialApp(
  theme: BrandTheme.build(brightness: Brightness.light),
  darkTheme: BrandTheme.build(brightness: Brightness.dark),
)
```

Or use the published package and pick a product accent:

```dart
import 'package:sahibul_ui/sahibul_ui.dart';

MaterialApp(
  theme: BrandTheme.build().withAccent(BrandAccents.pukatflow),
  darkTheme: BrandTheme.build(brightness: Brightness.dark)
      .withAccent(BrandAccents.pukatflow),
)
```

`BrandAccents` carries `core`, `nourdaily`, `hiquran`, `pukatflow` and `bonkbytes` straight from `tokens.json`. The package lives in `flutter/sahibul_ui`; run its checks with `fvm flutter analyze` and `fvm flutter test` from that folder.

## Lint the contract

```bash
npx --yes --package @google/design.md design.md lint design/DESIGN.md
```

Warnings about orphaned tokens are expected: the palette is wider than the compact component set.
