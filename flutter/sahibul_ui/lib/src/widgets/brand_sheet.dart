import 'package:flutter/material.dart';

import '../tokens/brand_tokens.dart';

/// Show a bottom sheet in the house style: rounded top, drag handle, a title,
/// and content that scrolls when it gets long.
Future<T?> showBrandSheet<T>({
  required BuildContext context,
  required String title,
  required WidgetBuilder builder,
  bool isScrollControlled = true,
  bool useRootNavigator = true,
}) {
  final scheme = Theme.of(context).colorScheme;
  return showModalBottomSheet<T>(
    context: context,
    isScrollControlled: isScrollControlled,
    useRootNavigator: useRootNavigator,
    useSafeArea: true,
    showDragHandle: true,
    backgroundColor: scheme.surface,
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(BrandRadius.r2xl)),
    ),
    builder: (sheetContext) {
      final media = MediaQuery.of(sheetContext);
      return ConstrainedBox(
        constraints: BoxConstraints(maxHeight: media.size.height * 0.9),
        child: Padding(
          padding: EdgeInsets.fromLTRB(
            BrandSpacing.s6,
            0,
            BrandSpacing.s6,
            BrandSpacing.s6 + media.viewInsets.bottom,
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(title, style: BrandType.h4.copyWith(color: scheme.onSurface)),
              const SizedBox(height: BrandSpacing.s4),
              Flexible(child: builder(sheetContext)),
            ],
          ),
        ),
      );
    },
  );
}
