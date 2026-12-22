import 'package:flutter/material.dart';

import '../tokens/brand_tokens.dart';

/// Outlined text field with a label above, helper and error text below, and
/// the house radius. The fill colour follows the surface token.
class BrandInput extends StatelessWidget {
  const BrandInput({
    super.key,
    this.controller,
    this.label,
    this.hint,
    this.helperText,
    this.errorText,
    this.prefixIcon,
    this.suffix,
    this.obscureText = false,
    this.enabled = true,
    this.maxLines = 1,
    this.keyboardType,
    this.textInputAction,
    this.onChanged,
    this.onSubmitted,
    this.focusNode,
  });

  final TextEditingController? controller;
  final String? label;
  final String? hint;
  final String? helperText;
  final String? errorText;
  final IconData? prefixIcon;
  final Widget? suffix;
  final bool obscureText;
  final bool enabled;
  final int maxLines;
  final TextInputType? keyboardType;
  final TextInputAction? textInputAction;
  final ValueChanged<String>? onChanged;
  final ValueChanged<String>? onSubmitted;
  final FocusNode? focusNode;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final scheme = theme.colorScheme;
    final radius = BorderRadius.circular(BrandRadius.lg);

    OutlineInputBorder border(Color color, [double width = 1]) => OutlineInputBorder(
          borderRadius: radius,
          borderSide: BorderSide(color: color, width: width),
        );

    return TextField(
      controller: controller,
      obscureText: obscureText,
      enabled: enabled,
      maxLines: obscureText ? 1 : maxLines,
      keyboardType: keyboardType,
      textInputAction: textInputAction,
      onChanged: onChanged,
      onSubmitted: onSubmitted,
      focusNode: focusNode,
      style: BrandType.body.copyWith(color: enabled ? scheme.onSurface : scheme.onSurfaceVariant),
      decoration: InputDecoration(
        labelText: label,
        hintText: hint,
        helperText: helperText,
        errorText: errorText,
        helperMaxLines: 3,
        errorMaxLines: 3,
        prefixIcon: prefixIcon == null ? null : Icon(prefixIcon, size: 20, color: scheme.onSurfaceVariant),
        suffixIcon: suffix,
        filled: true,
        fillColor: enabled ? scheme.surface : scheme.surfaceContainerHighest,
        contentPadding: const EdgeInsets.symmetric(horizontal: BrandSpacing.s4, vertical: BrandSpacing.s4),
        labelStyle: BrandType.bodySm.copyWith(color: scheme.onSurfaceVariant),
        hintStyle: BrandType.body.copyWith(color: scheme.onSurfaceVariant.withValues(alpha: 0.7)),
        helperStyle: BrandType.bodySm.copyWith(color: scheme.onSurfaceVariant),
        errorStyle: BrandType.bodySm.copyWith(color: scheme.error),
        border: border(scheme.outline),
        enabledBorder: border(scheme.outlineVariant),
        focusedBorder: border(scheme.primary, 1.6),
        errorBorder: border(scheme.error),
        focusedErrorBorder: border(scheme.error, 1.6),
        disabledBorder: border(scheme.outlineVariant.withValues(alpha: 0.6)),
      ),
    );
  }
}
