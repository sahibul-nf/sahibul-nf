---
version: "alpha"
name: Sahibul NF Brand Design System
description: One design family for every product Sahibul ships — the portfolio and client work at sahibul.dev, plus Nourdaily, hiQuran, and PukatFlow. Shared tokens, type, spacing and craft rules; a distinct accent per product.

colors:
  primary: "#1496A8"
  secondary: "#E8A54B"
  neutral: "#0B1C24"

  ink-900: "#0B1C24"
  ink-800: "#122833"
  ink-700: "#1A3340"
  slate-600: "#3A5560"
  slate-500: "#5A6F78"
  slate-400: "#8AA0A9"
  slate-300: "#C3D3D9"
  slate-200: "#DCE9ED"
  mist: "#E7F3F6"
  foam: "#F5FAFB"
  white: "#FFFFFF"
  cyan-400: "#46D3E3"
  cyan-500: "#2EC4D6"
  cyan-600: "#1496A8"
  cyan-700: "#0A7082"
  sand: "#EFE4D4"
  amber-400: "#F0B563"
  amber-500: "#E8A54B"
  amber-700: "#8F530E"
  emerald-600: "#1F8A6B"
  red-600: "#B4333F"

  canvas: "#F5FAFB"
  surface: "#FFFFFF"
  surface-muted: "#E7F3F6"
  surface-warm: "#EFE4D4"
  surface-inverse: "#0B1C24"
  text: "#0B1C24"
  text-soft: "#1A3340"
  text-muted: "#5A6F78"
  text-inverse: "#F5FAFB"
  accent: "#1496A8"
  accent-hover: "#0A7082"
  accent-text: "#0A7082"
  accent-soft: "#E7F3F6"
  accent-contrast: "#FFFFFF"
  highlight: "#E8A54B"
  highlight-strong: "#8F530E"
  success: "#1F8A6B"
  danger: "#B4333F"
  focus: "#0A7082"
  border: "rgba(11, 28, 36, 0.12)"
  border-strong: "rgba(11, 28, 36, 0.24)"

  dark-canvas: "#071319"
  dark-surface: "#0E2029"
  dark-surface-muted: "#132932"
  dark-text: "#EAF6F8"
  dark-text-muted: "#9BB3BC"
  dark-accent: "#46D3E3"
  dark-accent-text: "#46D3E3"
  dark-highlight: "#F0B563"

  nourdaily-accent: "#1FA85C"
  nourdaily-surface: "#EAF7EF"
  hiquran-accent: "#1F8A6B"
  hiquran-surface: "#EEF7F2"
  pukatflow-accent: "#F05B53"
  pukatflow-surface: "#FFF0EE"

  go-cyan: "#00ADD8"
  pink-400: "#FF69B4"
  pink-700: "#D63384"

typography:
  display:
    fontFamily: "Syne"
    fontSize: 76px
    fontWeight: "700"
    lineHeight: 0.96
    letterSpacing: -0.03em
  h1:
    fontFamily: "Syne"
    fontSize: 56px
    fontWeight: "700"
    lineHeight: 1.02
    letterSpacing: -0.025em
  h2:
    fontFamily: "Syne"
    fontSize: 40px
    fontWeight: "700"
    lineHeight: 1.08
    letterSpacing: -0.02em
  h3:
    fontFamily: "Syne"
    fontSize: 28px
    fontWeight: "700"
    lineHeight: 1.18
    letterSpacing: -0.015em
  h4:
    fontFamily: "Figtree"
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 1.3
    letterSpacing: -0.01em
  body-lg:
    fontFamily: "Figtree"
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 1.6
    letterSpacing: 0em
  body:
    fontFamily: "Figtree"
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.65
    letterSpacing: 0em
  body-sm:
    fontFamily: "Figtree"
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 1.55
    letterSpacing: 0em
  label:
    fontFamily: "Figtree"
    fontSize: 13px
    fontWeight: "600"
    lineHeight: 1.4
    letterSpacing: 0.02em
  overline:
    fontFamily: "Figtree"
    fontSize: 11px
    fontWeight: "700"
    lineHeight: 1.4
    letterSpacing: 0.14em
  mono:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: "500"
    lineHeight: 1.5
    letterSpacing: 0em

spacing:
  "0": 0px
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 20px
  "6": 24px
  "8": 32px
  "10": 40px
  "12": 48px
  "16": 64px
  "20": 80px
  "24": 96px
  "32": 128px
  gutter-mobile: 20px
  gutter-desktop: 48px
  section: 96px
  hero: 128px

rounded:
  xs: 4px
  sm: 6px
  md: 10px
  lg: 14px
  xl: 20px
  "2xl": 28px
  pill: 999px

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-contrast}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: 48px
    padding: "0 24px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: 48px
    padding: "0 24px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: 40px
    padding: "0 12px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: "{spacing.6}"
  card-product:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.6}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 48px
    padding: "0 16px"
  badge:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-hover}"
    typography: "{typography.overline}"
    rounded: "{rounded.pill}"
    height: 24px
    padding: "0 10px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.text-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "6px 10px"
  section-heading:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    typography: "{typography.h2}"
    rounded: "{rounded.xs}"
    padding: "0"
  footer:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.text-inverse}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    padding: "{spacing.16}"
---

## Overview

The Sahibul NF design system is one family with distinct accents. Every product shares the same type, spacing, radius, motion and craft rules, so a visitor who finds Nourdaily, hiQuran or the portfolio recognises the same maker. Each product keeps its own accent colour and its own subject matter, so nothing feels like a reskin.

The portfolio at `sahibul.dev` is the origin. It pairs a cool, airy canvas (`foam`, `mist`) with deep ink text and a single cyan accent, warmed only where warmth carries meaning: the sand band and amber highlight on selected moments. The visual direction follows the three reference sites Sahibul picked (adrianabelarde.com, kolkovsky.app, qalta.app): clean neutral surfaces, strong typographic hierarchy, one accent per screen, real product work shown first.

`design/tokens.json` is the source of truth. CSS custom properties for the web and a Flutter `ThemeData` are generated from it; this document is the contract for how those tokens are used.

**Key characteristics:**
- Cool light canvas with deep ink text; warmth (sand, amber) used sparingly as a highlight, never as a background flood.
- Two typefaces with strict jobs: Syne for display and section headings only, Figtree for every other word.
- One accent per screen. Cyan for the portfolio, green for Nourdaily, coral for PukatFlow, emerald for hiQuran.
- Real product imagery and live Apps first; decoration second.
- Generous whitespace, quiet borders (`border`), soft shadows used only to lift interactive surfaces.
- Written-first voice: plain sentences, concrete numbers (10K+ downloads, App Store and Play Store), no hype words.

## Colors

### Brand core (portfolio)

- **Accent (`{colors.accent}`, cyan-600)**: links, primary buttons, focus rings on the portfolio. Hover goes to `{colors.accent-hover}`. `{colors.cyan-500}` is for decorative fills and glows only, never for small text.
- **Highlight (`{colors.highlight}`, amber-500)**: one warm moment per screen, such as the Top Rated badge or a single stat. Small text on light surfaces uses `{colors.highlight-strong}`.
- **Warm surface (`{colors.surface-warm}`, sand)**: section bands and callouts that need to feel calmer than white.
- **Ink (`{colors.ink-900}`)**: headings and body on light. `{colors.ink-700}` softens secondary headings.
- **Muted (`{colors.text-muted}`)**: captions, metadata, nav links at rest. Never body copy that carries a key message.

### Neutrals

A cool slate ramp (`slate-200` to `slate-600`) supports borders, dividers and placeholders. `canvas` and `surface` are the default page and card backgrounds. Surfaces are `white` on `foam`, with `border` for the edge; never stack a coloured card on a coloured canvas without a neutral in between.

### Semantic

Components consume semantic names, not palette names: `canvas`, `surface`, `surface-muted`, `text`, `text-muted`, `border`, `accent`, `highlight`, `success`, `danger`, `focus`. This is what makes a dark theme and per-product accents a token swap rather than a rewrite.

### Dark theme

Defined now in `tokens.json` (`semantic.dark`) and generated for both web and Flutter. On the web it activates only when `data-theme="dark"` (or `class="theme-dark"`) is set, or `data-theme="auto"` respects the OS preference. The portfolio and product pages ship it (theme toggle: System, Light, Dark). New components should be built with semantic tokens so they work in both.

### Per-product accents

Each product overrides only its accent, accent-strong and tinted surface. Type, spacing, radii, motion and neutrals stay shared.

- **Nourdaily (`{colors.nourdaily-accent}`)**: calm green on `{colors.nourdaily-surface}`, with a dark reading UI. Feels gentle and daily, never clinical.
- **hiQuran (`{colors.hiquran-accent}`)**: quiet emerald on `{colors.hiquran-surface}`. Reverent, low stimulation, no bright accent on reading surfaces.
- **PukatFlow (`{colors.pukatflow-accent}`)**: coral on `{colors.pukatflow-surface}` with a dark charcoal hero, taken from PukatFlow's own `DESIGN.md`. It has the strongest personality of the family, which suits a field tool.

### Third-party marks

`go-cyan`, `pink-400` and `pink-700` exist only for third-party language and platform marks in decorative badges. They are never used for UI controls.

## Typography

### Font family

- **Syne** (600–800): display and section headings only. It is quirky and geometric; more than a few lines turns loud.
- **Figtree** (400–700): everything readable: body, UI labels, buttons, navigation, captions.
- **JetBrains Mono**: code-like values and small technical metadata only.

### Hierarchy

Display for the hero, h1 for page titles, h2 for section titles, h3 for card and case titles, h4 for smaller blocks. Body-lg leads a section, body for paragraphs, body-sm for secondary text, label for controls, overline for short uppercase tags (tracking 0.14em, never more than three words).

### Principles

- One heading level per section; do not skip from h2 to body without a visual subheading.
- Display sizes carry negative tracking; never apply them to Figtree body text.
- Measure caps at 68 characters for prose.
- Uppercase is reserved for overlines and badges; never for headings or buttons.
- Numbers in proof points (downloads, stores, years) use the same display face as the heading beside them.

## Layout

### Spacing system

A 4px base scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128. Mobile gutter 20px, desktop gutter 48px, section rhythm 96px, hero 128px. Components use steps 2 to 8; sections use 16 to 32.

### Grid & container

Content sits in a 1180px container centred with the gutter on each side. Multi-column card grids collapse to one column below 768px. The portfolio may break the container for full-bleed imagery, never for text.

### Whitespace philosophy

Space is the main signal of quality. A section that feels crowded should lose an element before it loses padding. Do not fill the gap between two blocks with a decorative divider when 32–48px of whitespace does the job.

## Elevation & Depth

Shadows lift interactive surfaces only: cards on hover, modals, floating badges. Resting cards use a 1px border and no shadow. Radius and border do most of the work; elevation is the exception.

### Shadow scale

`xs` and `sm` for chips and resting cards; `md` for hover and popovers; `lg` for modals and sheets; `glow` for the single primary focus moment on a screen.

## Shapes

Rounded corners: `sm` 6px for small inputs and tags, `md` 10px for inputs and small controls, `lg` 14px for compact cards, `xl` 20px for cards, `2xl` 28px for product showcase panels, `pill` for buttons and badges. Avoid mixing three or more radii in one view. Images keep `lg` or `xl` and are clipped, not framed with thick borders.

## Components

### Buttons

Primary: accent fill, `accent-contrast` text, pill, 48px tall on mobile (44px minimum touch target). Secondary: surface fill with `border`. Ghost: transparent, accent text. One primary button per view; the rest are secondary or ghost.

### Cards

Project and product cards: surface background, 1px `border`, `xl` radius, padding 24px. The preview image or live demo comes first, then the title, then a one-line outcome. Hover lifts with `shadow.md` and shifts no more than 2px.

### Inputs

Surface fill, 1px `border`, `md` radius, 48px tall, focus ring in `focus`. Labels sit above the field in `label` style. Error text uses `danger` with an icon, never colour alone.

### Navigation

Text links in `body-sm`, `text-muted` at rest, `text` on hover and active. The primary action in the header is a pill button. The header never carries more than five links.

### Badges

Pill, `accent-soft` background, `accent-hover` text, `overline` type. Use for status and proof only (Top Rated, Live, App Store), not as decoration.

### Product surfaces

Product pages follow the qalta pattern: one promise headline, three feature blocks with real screenshots, store buttons, and a short proof strip. Each product uses its accent from the palette above. No product page borrows another product's accent.

## Do's and Don'ts

### Do
- Start every screen with the work: live app, screenshot or demo, then the words.
- Use one accent per screen; let neutrals carry the rest.
- Use semantic tokens in components so light, dark and product themes follow automatically.
- Keep the voice written-first and concrete: what was built, for whom, what changed.
- Show real numbers only when they can be checked (10K+ downloads, App Store, Play Store).

### Don't
- Don't use Syne for body copy, buttons or labels.
- Don't put two accent colours side by side on the same control.
- Don't use raw hex values in components; add a token instead.
- Don't use cyan-500 or amber-500 for small text on light surfaces; use the 600/700 steps.
- Don't add a new component or token to the system until it is used in at least two places.
- Don't rebuild old product screens just to match the shared system; apply it to new work first.

## Responsive Behavior

### Breakpoints

sm 640px, md 768px, lg 1024px, xl 1280px. Designed mobile-first; the portfolio is checked at 360px, 768px and 1280px.

### Touch targets

Minimum 44×44px for anything tappable. Buttons 48px tall. Spacing between adjacent touch targets at least 8px.

### Collapsing strategy

Hero display drops from 76px to 44px on phones; h1 56 to 36; h2 40 to 28. Card grids go from 3 to 2 to 1 column. Navigation collapses to a compact menu; the primary CTA stays visible.

### Image behavior

Product screenshots keep their own aspect ratio, use `object-contain` on a neutral ink-900 backdrop for video and wide captures, and lazy-load below the fold.

## Iteration Guide

1. Change the value in `design/tokens.json`, never in generated files or components.
2. Run `node design/build-tokens.mjs` to regenerate `site/src/styles/tokens.css` and `design/dist/flutter/brand_tokens.dart`.
3. Run `npm run build` inside `site/` and check the page in a browser.
4. When a rule here changes, update this document in the same change as the tokens.
5. New tokens need at least two real usages. Until then keep the value local to the component.

## Known Gaps

- Dark mode is live. The demo modal and product CTA panel are intentionally dark in both themes.
- Spacing and radius tokens for the web are generated but only partially adopted in existing components; new components must use them.
- Flutter output is a `ThemeData` file (`design/dist/flutter/brand_tokens.dart`), not yet a published package. The plan is a local `sahibul_ui` package once 6–8 components are proven in a real app.
- Fonts are loaded from Google Fonts on the web and must be bundled (Syne, Figtree) for offline Flutter builds.
- The three reference sites were compared from their public HTML and CSS only, not a full visual audit.

## Portfolio website (sahibul.dev)

The website overrides the shared brand through `web` in `tokens.json`. Flutter output is not affected.

- Warm paper canvas (`#FBFAF7` light, `#100F0C` dark) with a warm ink ladder, ink pill buttons. Color comes from the products; the chrome adds only one marker accent.
- Display type: system rounded (SF Pro Rounded), self-hosted Nunito elsewhere. Body: system font.
- One product per block, shown large in device frames. Few words; details stay collapsed.

### Taste rules

Reference for feel only: https://theweekendproject.club (noted 2026-12-25). Never copy its fonts, artwork, copy, or code.

- **Marker:** one hand-drawn amber stroke on one key phrase per screen. It is emphasis, not decoration.
- **Stickers:** real app icons of our own products with a white rim, slight tilt, soft warm shadow. Each one links to its product.
- **Links:** dashed underline that turns amber on hover.
- **Buttons:** pill, amber ring on hover, small shrink on press.
- **Motion:** short (0.16 to 0.5s), ease-out, small travel. Hover effects only on pointer devices. Respect reduced motion.
- **Sound:** subtle, only after a deliberate action (switch, pick, copy, open or close a row). Never on load, hover, or scroll. Always with a visible, remembered mute button. Library: `cuelume` (MIT).
