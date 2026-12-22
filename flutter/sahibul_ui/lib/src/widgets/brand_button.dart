import 'package:flutter/material.dart';

import '../tokens/brand_tokens.dart';

enum BrandButtonVariant { primary, secondary, ghost }

enum BrandButtonSize { medium, small }

/// Pill button in the house style: Syne-like weight, 48px touch target by
/// default, one accent, no elevation.
class BrandButton extends StatelessWidget {
  const BrandButton({
    super.key,
    required this.label,
    this.onPressed,
    this.variant = BrandButtonVariant.primary,
    this.size = BrandButtonSize.medium,
    this.icon,
    this.isLoading = false,
    this.expand = false,
  });

  final String label;
  final VoidCallback? onPressed;
  final BrandButtonVariant variant;
  final BrandButtonSize size;
  final IconData? icon;
  final bool isLoading;
  final bool expand;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final enabled = onPressed != null && !isLoading;
    final height = size == BrandButtonSize.medium ? 48.0 : 40.0;
    final hPad = size == BrandButtonSize.medium ? BrandSpacing.s6 : BrandSpacing.s4;
    final radius = BorderRadius.circular(BrandRadius.pill);
    final foreground = switch (variant) {
      BrandButtonVariant.primary => scheme.onPrimary,
      BrandButtonVariant.secondary => scheme.onSurface,
      BrandButtonVariant.ghost => scheme.primary,
    };
    final background = switch (variant) {
      BrandButtonVariant.primary => scheme.primary,
      BrandButtonVariant.secondary => scheme.surface,
      BrandButtonVariant.ghost => Colors.transparent,
    };

    final child = Row(
      mainAxisSize: expand ? MainAxisSize.max : MainAxisSize.min,
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        if (isLoading)
          SizedBox(
            width: 16,
            height: 16,
            child: CircularProgressIndicator(strokeWidth: 2, color: foreground),
          )
        else if (icon != null)
          Icon(icon, size: 18, color: foreground),
        if (isLoading || icon != null) const SizedBox(width: BrandSpacing.s2),
        Flexible(
          child: Text(
            label,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: BrandType.label.copyWith(color: foreground, fontSize: 14),
          ),
        ),
      ],
    );

    return Opacity(
      opacity: enabled || isLoading ? 1 : 0.45,
      child: Material(
        color: background,
        shape: RoundedRectangleBorder(
          borderRadius: radius,
          side: variant == BrandButtonVariant.secondary
              ? BorderSide(color: scheme.outline)
              : BorderSide.none,
        ),
        clipBehavior: Clip.antiAlias,
        child: InkWell(
          onTap: enabled ? onPressed : null,
          child: ConstrainedBox(
            constraints: BoxConstraints(minHeight: height, minWidth: expand ? double.infinity : 0),
            child: Padding(
              padding: EdgeInsets.symmetric(horizontal: hPad, vertical: BrandSpacing.s2),
              child: child,
            ),
          ),
        ),
      ),
    );
  }
}
