#!/usr/bin/env node
/**
 * Brand token compiler.
 *
 *   design/tokens.json  ->  site/src/styles/tokens.css
 *                       ->  design/dist/flutter/brand_tokens.dart
 *
 * Run: node design/build-tokens.mjs
 * Everything it writes is generated; never edit the outputs by hand.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '..')
const tokens = JSON.parse(readFileSync(resolve(here, 'tokens.json'), 'utf8'))

const banner = (comment = '/*') =>
  comment === '/*'
    ? `/* AUTO-GENERATED from design/tokens.json (v${tokens.meta.version}). Do not edit.\n   Run: node design/build-tokens.mjs */\n`
    : `// AUTO-GENERATED from design/tokens.json (v${tokens.meta.version}). Do not edit.\n// Run: node design/build-tokens.mjs\n`

/* ------------------------------------------------------------------ CSS --- */

const css = []
css.push(banner())

css.push('@theme static {')
css.push(`  --font-display: ${tokens.font.display};`)
css.push(`  --font-body: ${tokens.font.body};`)
css.push(`  --font-mono: ${tokens.font.mono};`)
css.push('')
for (const [name, value] of Object.entries(tokens.color.primitive)) {
  css.push(`  --color-${name}: ${value};`)
}
for (const [name, value] of Object.entries(tokens.color.thirdparty)) {
  css.push(`  --color-${name}: ${value};`)
}
css.push('')
// Light semantics are the default Tailwind theme values.
for (const [name, value] of Object.entries(tokens.color.alias)) {
  css.push(`  --color-${name}: ${value};`)
}
css.push('')
for (const [name, value] of Object.entries(tokens.color.semantic.light)) {
  css.push(`  --color-${name}: ${value};`)
}
css.push('')
for (const [name, value] of Object.entries(tokens.radius)) {
  css.push(`  --radius-${name}: ${value};`)
}
css.push('')
for (const [name, value] of Object.entries(tokens.shadow)) {
  css.push(`  --shadow-${name}: ${value};`)
}
css.push('')
for (const [name, step] of Object.entries(tokens.typography)) {
  css.push(`  --text-${name}: ${step.size};`)
  css.push(`  --text-${name}--line-height: ${step.lineHeight};`)
  css.push(`  --text-${name}--letter-spacing: ${step.tracking};`)
  css.push(`  --text-${name}--font-weight: ${step.weight};`)
}
css.push('}')
css.push('')

css.push(':root {')
css.push(`  color-scheme: light;`)
for (const [name, value] of Object.entries(tokens.space)) {
  css.push(`  --space-${name}: ${value};`)
}
for (const [name, value] of Object.entries(tokens.motion)) {
  css.push(`  --motion-${name}: ${value};`)
}
css.push(`  --container-page: ${tokens.layout.container};`)
css.push(`  --measure: ${tokens.layout.measure};`)
for (const [name, value] of Object.entries(tokens.layout.breakpoints)) {
  css.push(`  --bp-${name}: ${value};`)
}
for (const [name, product] of Object.entries(tokens.products)) {
  css.push(`  --product-${name}-accent: ${product.accent};`)
  css.push(`  --product-${name}-accent-strong: ${product['accent-strong']};`)
  css.push(`  --product-${name}-surface: ${product.surface};`)
}
css.push('}')
css.push('')

// Dark theme: opt in with data-theme="dark" / .theme-dark. Never applied by default,
// so the light portfolio renders exactly as designed.
const darkVars = (indent) =>
  Object.entries(tokens.color.semantic.dark)
    .map(([name, value]) => `${indent}--color-${name}: ${value};`)
    .join('\n')

// Lets a subtree stay light inside a dark page (printed resume "paper").
css.push('[data-theme="light"] {')
css.push('  color-scheme: light;')
css.push(
  Object.entries(tokens.color.semantic.light)
    .map(([name, value]) => `  --color-${name}: ${value};`)
    .join('\n'),
)
css.push('}')
css.push('')

css.push('[data-theme="dark"],\n.theme-dark {')
css.push('  color-scheme: dark;')
css.push(darkVars('  '))
css.push('}')
css.push('')
css.push('@media (prefers-color-scheme: dark) {\n  html[data-theme="auto"] {')
css.push('    color-scheme: dark;')
css.push(darkVars('    ').replace(/^ {4}/gm, '    '))
css.push('  }\n}')
css.push('')

// Portfolio-only overrides (tokens.web). Same selectors as above, so they win by order.
if (tokens.web) {
  const vars = (map, indent = '  ') =>
    Object.entries(map).map(([name, value]) => `${indent}--color-${name}: ${value};`).join('\n')
  const { font, light, dark } = tokens.web
  css.push(`:root {\n  --font-display: ${font.display};\n  --font-body: ${font.body};\n}\n`)
  css.push(`:root,\n[data-theme="light"] {\n${vars(light)}\n}\n`)
  css.push(`[data-theme="dark"],\n.theme-dark {\n${vars(dark)}\n}\n`)
  css.push(`@media (prefers-color-scheme: dark) {\n  html[data-theme="auto"] {\n${vars(dark, '    ')}\n  }\n}\n`)
}

mkdirSync(resolve(repo, 'site/src/styles'), { recursive: true })
writeFileSync(resolve(repo, 'site/src/styles/tokens.css'), css.join('\n'), 'utf8')

/* --------------------------------------------------------------- Dart --- */

const dartColor = (hex) => {
  const v = hex.replace('#', '')
  return `Color(0xFF${v.toUpperCase()})`
}

const camel = (s) =>
  s
    .replace(/[-_ ]([a-z0-9])/g, (_, c) => c.toUpperCase())
    .replace(/^[A-Z]/, (c) => c.toLowerCase())
    .replace(/^(\d)/, 'r$1')

const dart = []
dart.push(banner('//'))
dart.push(`import 'package:flutter/material.dart';\n`)
dart.push(`class BrandColors {`)
dart.push(`  const BrandColors._();`)
for (const [name, value] of Object.entries(tokens.color.primitive)) {
  dart.push(`  static const Color ${camel(name)} = ${dartColor(value)};`)
}
dart.push('}\n')

const colorScheme = (theme) => {
  const c = tokens.color.semantic[theme]
  return [
    `  static const ColorScheme ${theme}Scheme = ColorScheme(`,
    `    brightness: Brightness.${theme === 'light' ? 'light' : 'dark'},`,
    `    primary: ${dartColor(c.accent)},`,
    `    onPrimary: ${dartColor(c['accent-contrast'])},`,
    `    primaryContainer: ${dartColor(c['accent-soft'])},`,
    `    onPrimaryContainer: ${dartColor(c.text)},`,
    `    secondary: ${dartColor(c.highlight)},`,
    `    onSecondary: ${dartColor('#0B1C24')},`,
    `    surface: ${dartColor(c.surface)},`,
    `    onSurface: ${dartColor(c.text)},`,
    `    onSurfaceVariant: ${dartColor(c['text-muted'])},`,
    `    error: ${dartColor(c.danger)},`,
    `    onError: ${dartColor(c['accent-contrast'])},`,
    `    outline: ${dartColor(c['border-strong'].startsWith('rgba') ? (theme === 'light' ? '#C3D3D9' : '#3A5560') : c['border-strong'])},`,
    `    outlineVariant: ${dartColor(theme === 'light' ? '#DCE9ED' : '#132932')},`,
    `    surfaceContainerHighest: ${dartColor(c['surface-muted'])},`,
    `  );`,
  ].join('\n')
}

dart.push(`class BrandSemantic {\n  const BrandSemantic._();`)
dart.push(colorScheme('light'))
dart.push('')
dart.push(colorScheme('dark'))
dart.push(`}\n`)

dart.push(`class BrandSpacing {\n  const BrandSpacing._();`)
for (const [name, value] of Object.entries(tokens.space)) {
  if (!/^\d+$/.test(name)) continue
  dart.push(`  static const double s${name} = ${parseFloat(value)};`)
}
dart.push('}\n')

dart.push(`class BrandRadius {\n  const BrandRadius._();`)
for (const [name, value] of Object.entries(tokens.radius)) {
  dart.push(`  static const double ${camel(name)} = ${parseFloat(value)};`)
}
dart.push('}\n')

dart.push(`class BrandType {\n  const BrandType._();`)
for (const [name, step] of Object.entries(tokens.typography)) {
  dart.push(`  static const TextStyle ${camel(name)} = TextStyle(`)
  dart.push(`    fontSize: ${parseFloat(step.size)},`)
  dart.push(`    height: ${parseFloat(step.lineHeight)},`)
  dart.push(`    fontWeight: FontWeight.w${step.weight},`)
  dart.push(`    letterSpacing: ${parseFloat(step.tracking) * parseFloat(step.size)},`)
  dart.push(`  );`)
}
dart.push('}\n')

dart.push(`class BrandAccent {`)
dart.push(`  const BrandAccent({`)
dart.push(`    required this.name,`)
dart.push(`    required this.accent,`)
dart.push(`    required this.strong,`)
dart.push(`    required this.surface,`)
dart.push(`    required this.onSurface,`)
dart.push(`  });`)
dart.push(`  final String name;`)
dart.push(`  final Color accent;`)
dart.push(`  final Color strong;`)
dart.push(`  final Color surface;`)
dart.push(`  final Color onSurface;`)
dart.push(`}\n`)

dart.push(`class BrandAccents {\n  const BrandAccents._();`)
for (const [name, p] of Object.entries(tokens.products ?? {})) {
  dart.push(`  static const BrandAccent ${camel(name)} = BrandAccent(`)
  dart.push(`    name: '${name}',`)
  dart.push(`    accent: ${dartColor(p.accent)},`)
  dart.push(`    strong: ${dartColor(p['accent-strong'])},`)
  dart.push(`    surface: ${dartColor(p.surface)},`)
  dart.push(`    onSurface: ${dartColor(p['on-surface'])},`)
  dart.push(`  );`)
}
dart.push('}\n')

dart.push(`class BrandTheme {\n  const BrandTheme._();`)
dart.push(`  static ThemeData ${'build'}({Brightness brightness = Brightness.light}) {`)
dart.push(`    final scheme = brightness == Brightness.light ? BrandSemantic.lightScheme : BrandSemantic.darkScheme;`)
dart.push(`    return ThemeData(`)
dart.push(`      useMaterial3: true,`)
dart.push(`      colorScheme: scheme,`)
dart.push(`      scaffoldBackgroundColor: scheme.surface,`)
dart.push(`      textTheme: const TextTheme(`)
dart.push(`        displayLarge: BrandType.display,`)
dart.push(`        headlineLarge: BrandType.h1,`)
dart.push(`        headlineMedium: BrandType.h2,`)
dart.push(`        headlineSmall: BrandType.h3,`)
dart.push(`        titleMedium: BrandType.h4,`)
dart.push(`        bodyLarge: BrandType.bodyLg,`)
dart.push(`        bodyMedium: BrandType.body,`)
dart.push(`        bodySmall: BrandType.bodySm,`)
dart.push(`        labelLarge: BrandType.label,`)
dart.push(`        labelSmall: BrandType.overline,`)
dart.push(`      ),`)
dart.push(`      cardTheme: CardThemeData(`)
dart.push(`        elevation: 0,`)
dart.push(`        color: scheme.surface,`)
dart.push(`        shape: RoundedRectangleBorder(`)
dart.push(`          borderRadius: BorderRadius.circular(BrandRadius.xl),`)
dart.push(`          side: BorderSide(color: scheme.outlineVariant),`)
dart.push(`        ),`)
dart.push(`      ),`)
dart.push(`      filledButtonTheme: FilledButtonThemeData(`)
dart.push(`        style: FilledButton.styleFrom(`)
dart.push(`          backgroundColor: scheme.primary,`)
dart.push(`          foregroundColor: scheme.onPrimary,`)
dart.push(`          minimumSize: const Size(0, 48),`)
dart.push(`          padding: const EdgeInsets.symmetric(horizontal: BrandSpacing.s6),`)
dart.push(`          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(BrandRadius.pill)),`)
dart.push(`          textStyle: BrandType.label,`)
dart.push(`        ),`)
dart.push(`      ),`)
dart.push(`    );`)
dart.push(`  }`)
dart.push(`}`)
dart.push('')

dart.push(`extension BrandAccentTheme on ThemeData {`)
dart.push(`  /// Return a copy of this theme whose primary colour is the given product accent.`)
dart.push(`  ThemeData withAccent(BrandAccent accent) {`)
dart.push(`    final isLight = brightness == Brightness.light;`)
dart.push(`    final scheme = colorScheme.copyWith(`)
dart.push(`      primary: isLight ? accent.strong : accent.accent,`)
dart.push(`      onPrimary: BrandColors.white,`)
dart.push(`      primaryContainer: isLight ? accent.surface : Color.lerp(accent.surface, BrandColors.ink900, 0.82),`)
dart.push(`      onPrimaryContainer: isLight ? accent.onSurface : BrandColors.foam,`)
dart.push(`      secondary: accent.accent,`)
dart.push(`    );`)
dart.push(`    return copyWith(`)
dart.push(`      colorScheme: scheme,`)
dart.push(`      filledButtonTheme: FilledButtonThemeData(`)
dart.push(`        style: FilledButton.styleFrom(`)
dart.push(`          backgroundColor: scheme.primary,`)
dart.push(`          foregroundColor: scheme.onPrimary,`)
dart.push(`          minimumSize: const Size(0, 48),`)
dart.push(`          padding: const EdgeInsets.symmetric(horizontal: BrandSpacing.s6),`)
dart.push(`          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(BrandRadius.pill)),`)
dart.push(`          textStyle: BrandType.label,`)
dart.push(`        ),`)
dart.push(`      ),`)
dart.push(`    );`)
dart.push(`  }`)
dart.push(`}`)
dart.push('')

const outFiles = [
  resolve(repo, 'design/dist/flutter/brand_tokens.dart'),
  resolve(repo, 'flutter/sahibul_ui/lib/src/tokens/brand_tokens.dart'),
]
for (const out of outFiles) {
  mkdirSync(resolve(out, '..'), { recursive: true })
  writeFileSync(out, dart.join('\n'), 'utf8')
}

console.log('tokens.css + brand_tokens.dart generated')
