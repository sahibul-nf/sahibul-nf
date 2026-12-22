import 'package:flutter/material.dart';

import '../tokens/brand_tokens.dart';

enum BrandBadgeTone { neutral, accent, success, warning, danger }

/// Small status pill: "Live", "Open source", "Beta". Uses the theme primary
/// for [BrandBadgeTone.accent] so it follows the product accent automatically.
class BrandBadge extends StatelessWidget {
  const BrandBadge({
    super.key,
    required this.label,
    this.tone = BrandBadgeTone.neutral,
    this.dot = true,
    this.icon,
  });

  final String label;
  final BrandBadgeTone tone;
  final bool dot;
  final IconData? icon;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final scheme = theme.colorScheme;
    final dark = theme.brightness == Brightness.dark;

    final (bg, fg) = switch (tone) {
      BrandBadgeTone.neutral => (scheme.surfaceContainerHighest, scheme.onSurfaceVariant),
      BrandBadgeTone.accent => (scheme.primaryContainer, dark ? scheme.onPrimaryContainer : scheme.primary),
      BrandBadgeTone.success => (
          (dark ? const Color(0xFF6FD6AE) : BrandColors.emerald600).withValues(alpha: 0.14),
          dark ? const Color(0xFF6FD6AE) : BrandColors.emerald600,
        ),
      BrandBadgeTone.warning => (
          BrandColors.amber500.withValues(alpha: 0.18),
          dark ? BrandColors.amber400 : BrandColors.amber700,
        ),
      BrandBadgeTone.danger => (scheme.error.withValues(alpha: 0.12), scheme.error),
    };

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: BrandSpacing.s3, vertical: 5),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(BrandRadius.pill)),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (icon != null)
            Icon(icon, size: 12, color: fg)
          else if (dot)
            Container(
              width: 6,
              height: 6,
              decoration: BoxDecoration(color: fg, shape: BoxShape.circle),
            ),
          if (icon != null || dot) const SizedBox(width: 6),
          Text(
            label,
            style: BrandType.overline.copyWith(color: fg, fontSize: 11, letterSpacing: 0.8),
          ),
        ],
      ),
    );
  }
}
