import 'package:flutter/material.dart';

import '../tokens/brand_tokens.dart';

/// Section heading: uppercase overline, Syne-weight title, optional trailing
/// action on the right.
class BrandSectionHeader extends StatelessWidget {
  const BrandSectionHeader({
    super.key,
    this.overline,
    required this.title,
    this.action,
  });

  final String? overline;
  final String title;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Row(
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              if (overline != null) ...[
                Text(
                  overline!.toUpperCase(),
                  style: BrandType.overline.copyWith(color: scheme.primary),
                ),
                const SizedBox(height: BrandSpacing.s1),
              ],
              Text(title, style: BrandType.h3.copyWith(color: scheme.onSurface)),
            ],
          ),
        ),
        if (action != null) ...[const SizedBox(width: BrandSpacing.s4), action!],
      ],
    );
  }
}
