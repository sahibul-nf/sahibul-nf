import 'package:flutter/material.dart';

import '../tokens/brand_tokens.dart';

enum BrandCardTone { surface, muted, ink }

/// Flat card with a hairline border and the house radius. Optionally tappable
/// and optionally tinted by a product accent.
class BrandCard extends StatelessWidget {
  const BrandCard({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.all(BrandSpacing.s6),
    this.onTap,
    this.tone = BrandCardTone.surface,
    this.accent,
    this.radius = BrandRadius.xl,
  });

  final Widget child;
  final EdgeInsetsGeometry padding;
  final VoidCallback? onTap;
  final BrandCardTone tone;
  final Color? accent;
  final double radius;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final dark = Theme.of(context).brightness == Brightness.dark;
    final (bg, fg, border) = switch (tone) {
      BrandCardTone.surface => (scheme.surface, scheme.onSurface, scheme.outlineVariant),
      BrandCardTone.muted => (scheme.surfaceContainerHighest, scheme.onSurface, scheme.outlineVariant),
      BrandCardTone.ink => (
          dark ? BrandColors.ink800 : BrandColors.ink900,
          BrandColors.foam,
          dark ? BrandColors.ink700 : BrandColors.ink800,
        ),
    };

    final shape = RoundedRectangleBorder(
      borderRadius: BorderRadius.circular(radius),
      side: BorderSide(color: accent?.withValues(alpha: 0.45) ?? border),
    );

    return Material(
      color: bg,
      shape: shape,
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onTap,
        child: DefaultTextStyle.merge(
          style: TextStyle(color: fg),
          child: Padding(padding: padding, child: child),
        ),
      ),
    );
  }
}
