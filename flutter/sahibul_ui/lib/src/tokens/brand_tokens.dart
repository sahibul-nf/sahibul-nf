// AUTO-GENERATED from design/tokens.json (v1.0.0). Do not edit.
// Run: node design/build-tokens.mjs

import 'package:flutter/material.dart';

class BrandColors {
  const BrandColors._();
  static const Color ink900 = Color(0xFF0B1C24);
  static const Color ink800 = Color(0xFF122833);
  static const Color ink700 = Color(0xFF1A3340);
  static const Color slate600 = Color(0xFF3A5560);
  static const Color slate500 = Color(0xFF5A6F78);
  static const Color slate400 = Color(0xFF8AA0A9);
  static const Color slate300 = Color(0xFFC3D3D9);
  static const Color slate200 = Color(0xFFDCE9ED);
  static const Color mist = Color(0xFFE7F3F6);
  static const Color foam = Color(0xFFF5FAFB);
  static const Color white = Color(0xFFFFFFFF);
  static const Color cyan400 = Color(0xFF46D3E3);
  static const Color cyan500 = Color(0xFF2EC4D6);
  static const Color cyan600 = Color(0xFF1496A8);
  static const Color cyan700 = Color(0xFF0A7082);
  static const Color sand = Color(0xFFEFE4D4);
  static const Color amber400 = Color(0xFFF0B563);
  static const Color amber500 = Color(0xFFE8A54B);
  static const Color amber700 = Color(0xFF8F530E);
  static const Color emerald600 = Color(0xFF1F8A6B);
  static const Color red600 = Color(0xFFB4333F);
}

class BrandSemantic {
  const BrandSemantic._();
  static const ColorScheme lightScheme = ColorScheme(
    brightness: Brightness.light,
    primary: Color(0xFF1496A8),
    onPrimary: Color(0xFFFFFFFF),
    primaryContainer: Color(0xFFE7F3F6),
    onPrimaryContainer: Color(0xFF0B1C24),
    secondary: Color(0xFFE8A54B),
    onSecondary: Color(0xFF0B1C24),
    surface: Color(0xFFFFFFFF),
    onSurface: Color(0xFF0B1C24),
    onSurfaceVariant: Color(0xFF5A6F78),
    error: Color(0xFFB4333F),
    onError: Color(0xFFFFFFFF),
    outline: Color(0xFFC3D3D9),
    outlineVariant: Color(0xFFDCE9ED),
    surfaceContainerHighest: Color(0xFFE7F3F6),
  );

  static const ColorScheme darkScheme = ColorScheme(
    brightness: Brightness.dark,
    primary: Color(0xFF46D3E3),
    onPrimary: Color(0xFF04252C),
    primaryContainer: Color(0xFF103039),
    onPrimaryContainer: Color(0xFFEAF6F8),
    secondary: Color(0xFFF0B563),
    onSecondary: Color(0xFF0B1C24),
    surface: Color(0xFF0E2029),
    onSurface: Color(0xFFEAF6F8),
    onSurfaceVariant: Color(0xFF9BB3BC),
    error: Color(0xFFF08A92),
    onError: Color(0xFF04252C),
    outline: Color(0xFF3A5560),
    outlineVariant: Color(0xFF132932),
    surfaceContainerHighest: Color(0xFF132932),
  );
}

class BrandSpacing {
  const BrandSpacing._();
  static const double s0 = 0;
  static const double s1 = 4;
  static const double s2 = 8;
  static const double s3 = 12;
  static const double s4 = 16;
  static const double s5 = 20;
  static const double s6 = 24;
  static const double s8 = 32;
  static const double s10 = 40;
  static const double s12 = 48;
  static const double s16 = 64;
  static const double s20 = 80;
  static const double s24 = 96;
  static const double s32 = 128;
}

class BrandRadius {
  const BrandRadius._();
  static const double xs = 4;
  static const double sm = 6;
  static const double md = 10;
  static const double lg = 14;
  static const double xl = 20;
  static const double r2xl = 28;
  static const double pill = 999;
}

class BrandType {
  const BrandType._();
  static const TextStyle display = TextStyle(
    fontSize: 76,
    height: 0.96,
    fontWeight: FontWeight.w700,
    letterSpacing: -2.28,
  );
  static const TextStyle h1 = TextStyle(
    fontSize: 56,
    height: 1.02,
    fontWeight: FontWeight.w700,
    letterSpacing: -1.4000000000000001,
  );
  static const TextStyle h2 = TextStyle(
    fontSize: 40,
    height: 1.08,
    fontWeight: FontWeight.w700,
    letterSpacing: -0.8,
  );
  static const TextStyle h3 = TextStyle(
    fontSize: 28,
    height: 1.18,
    fontWeight: FontWeight.w700,
    letterSpacing: -0.42,
  );
  static const TextStyle h4 = TextStyle(
    fontSize: 20,
    height: 1.3,
    fontWeight: FontWeight.w600,
    letterSpacing: -0.2,
  );
  static const TextStyle bodyLg = TextStyle(
    fontSize: 18,
    height: 1.6,
    fontWeight: FontWeight.w400,
    letterSpacing: 0,
  );
  static const TextStyle body = TextStyle(
    fontSize: 16,
    height: 1.65,
    fontWeight: FontWeight.w400,
    letterSpacing: 0,
  );
  static const TextStyle bodySm = TextStyle(
    fontSize: 14,
    height: 1.55,
    fontWeight: FontWeight.w400,
    letterSpacing: 0,
  );
  static const TextStyle label = TextStyle(
    fontSize: 13,
    height: 1.4,
    fontWeight: FontWeight.w600,
    letterSpacing: 0.26,
  );
  static const TextStyle overline = TextStyle(
    fontSize: 11,
    height: 1.4,
    fontWeight: FontWeight.w700,
    letterSpacing: 1.54,
  );
  static const TextStyle mono = TextStyle(
    fontSize: 13,
    height: 1.5,
    fontWeight: FontWeight.w500,
    letterSpacing: 0,
  );
}

class BrandAccent {
  const BrandAccent({
    required this.name,
    required this.accent,
    required this.strong,
    required this.surface,
    required this.onSurface,
  });
  final String name;
  final Color accent;
  final Color strong;
  final Color surface;
  final Color onSurface;
}

class BrandAccents {
  const BrandAccents._();
  static const BrandAccent core = BrandAccent(
    name: 'core',
    accent: Color(0xFF1496A8),
    strong: Color(0xFF0A7082),
    surface: Color(0xFFE7F3F6),
    onSurface: Color(0xFF0B1C24),
  );
  static const BrandAccent nourdaily = BrandAccent(
    name: 'nourdaily',
    accent: Color(0xFF1FA85C),
    strong: Color(0xFF0F7A43),
    surface: Color(0xFFEAF7EF),
    onSurface: Color(0xFF0B1C24),
  );
  static const BrandAccent hiquran = BrandAccent(
    name: 'hiquran',
    accent: Color(0xFF1F8A6B),
    strong: Color(0xFF12654C),
    surface: Color(0xFFEEF7F2),
    onSurface: Color(0xFF0E2B22),
  );
  static const BrandAccent pukatflow = BrandAccent(
    name: 'pukatflow',
    accent: Color(0xFFF05B53),
    strong: Color(0xFFB93B33),
    surface: Color(0xFFFFF0EE),
    onSurface: Color(0xFF1A1A1A),
  );
  static const BrandAccent bonkbytes = BrandAccent(
    name: 'bonkbytes',
    accent: Color(0xFF4A6FA5),
    strong: Color(0xFF2F4C77),
    surface: Color(0xFFEEF2F9),
    onSurface: Color(0xFF101B2C),
  );
}

class BrandTheme {
  const BrandTheme._();
  static ThemeData build({Brightness brightness = Brightness.light}) {
    final scheme = brightness == Brightness.light ? BrandSemantic.lightScheme : BrandSemantic.darkScheme;
    return ThemeData(
      useMaterial3: true,
      colorScheme: scheme,
      scaffoldBackgroundColor: scheme.surface,
      textTheme: const TextTheme(
        displayLarge: BrandType.display,
        headlineLarge: BrandType.h1,
        headlineMedium: BrandType.h2,
        headlineSmall: BrandType.h3,
        titleMedium: BrandType.h4,
        bodyLarge: BrandType.bodyLg,
        bodyMedium: BrandType.body,
        bodySmall: BrandType.bodySm,
        labelLarge: BrandType.label,
        labelSmall: BrandType.overline,
      ),
      cardTheme: CardThemeData(
        elevation: 0,
        color: scheme.surface,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(BrandRadius.xl),
          side: BorderSide(color: scheme.outlineVariant),
        ),
      ),
      filledButtonTheme: FilledButtonThemeData(
        style: FilledButton.styleFrom(
          backgroundColor: scheme.primary,
          foregroundColor: scheme.onPrimary,
          minimumSize: const Size(0, 48),
          padding: const EdgeInsets.symmetric(horizontal: BrandSpacing.s6),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(BrandRadius.pill)),
          textStyle: BrandType.label,
        ),
      ),
    );
  }
}

extension BrandAccentTheme on ThemeData {
  /// Return a copy of this theme whose primary colour is the given product accent.
  ThemeData withAccent(BrandAccent accent) {
    final isLight = brightness == Brightness.light;
    final scheme = colorScheme.copyWith(
      primary: isLight ? accent.strong : accent.accent,
      onPrimary: BrandColors.white,
      primaryContainer: isLight ? accent.surface : Color.lerp(accent.surface, BrandColors.ink900, 0.82),
      onPrimaryContainer: isLight ? accent.onSurface : BrandColors.foam,
      secondary: accent.accent,
    );
    return copyWith(
      colorScheme: scheme,
      filledButtonTheme: FilledButtonThemeData(
        style: FilledButton.styleFrom(
          backgroundColor: scheme.primary,
          foregroundColor: scheme.onPrimary,
          minimumSize: const Size(0, 48),
          padding: const EdgeInsets.symmetric(horizontal: BrandSpacing.s6),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(BrandRadius.pill)),
          textStyle: BrandType.label,
        ),
      ),
    );
  }
}
