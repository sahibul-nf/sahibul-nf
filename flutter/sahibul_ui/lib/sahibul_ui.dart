/// Sahibul UI: the Flutter side of the sahibul.dev design system.
///
/// One family, distinct accents. Tokens are generated from
/// `design/tokens.json`, so the web portfolio and every Flutter product share
/// the same colours, type scale, spacing and radii.
///
/// ```dart
/// MaterialApp(
///   theme: BrandTheme.build().withAccent(BrandAccents.nourdaily),
///   darkTheme: BrandTheme.build(brightness: Brightness.dark)
///       .withAccent(BrandAccents.nourdaily),
/// )
/// ```
library;

export 'src/tokens/brand_tokens.dart';
export 'src/widgets/brand_badge.dart';
export 'src/widgets/brand_button.dart';
export 'src/widgets/brand_card.dart';
export 'src/widgets/brand_empty_state.dart';
export 'src/widgets/brand_input.dart';
export 'src/widgets/brand_section_header.dart';
export 'src/widgets/brand_sheet.dart';
