import 'package:flutter/material.dart';

import '../tokens/brand_tokens.dart';

/// Centered empty state: icon in a soft circle, a short title, one sentence,
/// and an optional action.
class BrandEmptyState extends StatelessWidget {
  const BrandEmptyState({
    super.key,
    required this.icon,
    required this.title,
    required this.message,
    this.action,
    this.compact = false,
  });

  final IconData icon;
  final String title;
  final String message;
  final Widget? action;
  final bool compact;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final pad = compact ? BrandSpacing.s6 : BrandSpacing.s10;

    return Padding(
      padding: EdgeInsets.symmetric(horizontal: pad, vertical: pad),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 56,
            height: 56,
            decoration: BoxDecoration(color: scheme.primaryContainer, shape: BoxShape.circle),
            child: Icon(icon, size: 26, color: scheme.primary),
          ),
          const SizedBox(height: BrandSpacing.s4),
          Text(
            title,
            textAlign: TextAlign.center,
            style: BrandType.h4.copyWith(color: scheme.onSurface),
          ),
          const SizedBox(height: BrandSpacing.s2),
          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 360),
            child: Text(
              message,
              textAlign: TextAlign.center,
              style: BrandType.bodySm.copyWith(color: scheme.onSurfaceVariant),
            ),
          ),
          if (action != null) ...[
            const SizedBox(height: BrandSpacing.s6),
            action!,
          ],
        ],
      ),
    );
  }
}
