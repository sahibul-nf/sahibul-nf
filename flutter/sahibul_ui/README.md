# sahibul_ui

Flutter side of the [sahibul.dev design system](../../design/DESIGN.md). Same tokens as the website, generated from [`design/tokens.json`](../../design/tokens.json).

## What is inside

| File | What it gives you |
| --- | --- |
| `BrandColors`, `BrandSemantic`, `BrandSpacing`, `BrandRadius`, `BrandType` | Raw tokens and the light / dark `ColorScheme` |
| `BrandAccents`, `ThemeData.withAccent()` | Per-product accents: `core`, `nourdaily`, `hiquran`, `pukatflow`, `bonkbytes` |
| `BrandTheme.build()` | `ThemeData` with Material 3, text theme, card and filled button styles |
| `BrandButton` | Pill button: primary, secondary, ghost; medium / small; icon; loading |
| `BrandCard` | Flat bordered card: surface, muted, ink tones; tappable; accent border |
| `BrandBadge` | Status pill: neutral, accent, success, warning, danger |
| `BrandInput` | Outlined text field with label, helper, error, prefix and suffix |
| `BrandEmptyState` | Icon circle, title, message, optional action |
| `BrandSectionHeader` | Overline + title + optional trailing action |
| `showBrandSheet` | Styled modal bottom sheet with title and scrolling content |

## Use it

```yaml
dependencies:
  sahibul_ui:
    path: ../flutter/sahibul_ui
```

```dart
import 'package:sahibul_ui/sahibul_ui.dart';

MaterialApp(
  theme: BrandTheme.build().withAccent(BrandAccents.nourdaily),
  darkTheme: BrandTheme.build(brightness: Brightness.dark)
      .withAccent(BrandAccents.nourdaily),
  home: Scaffold(
    body: Padding(
      padding: const EdgeInsets.all(BrandSpacing.s6),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const BrandBadge(label: 'Live', tone: BrandBadgeTone.accent),
          const SizedBox(height: BrandSpacing.s4),
          Text('Trip capital, readable.', style: BrandType.h2),
          const SizedBox(height: BrandSpacing.s4),
          BrandButton(label: 'Start a trip', onPressed: () {}),
        ],
      ),
    ),
  ),
)
```

## Preview

`example/` is a small gallery with a light / dark toggle and a product accent picker:

```bash
cd flutter/sahibul_ui/example
fvm flutter run -d chrome
```

## Develop

```bash
cd flutter/sahibul_ui
fvm flutter pub get
fvm flutter analyze
fvm flutter test
```

Do not edit `lib/src/tokens/brand_tokens.dart` by hand. Change `design/tokens.json` and run `node design/build-tokens.mjs` from the repo root; the generator writes both this package and `design/dist/flutter/brand_tokens.dart`.
