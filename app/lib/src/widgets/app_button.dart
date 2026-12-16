import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../theme/app_text.dart';
import 'app_loading.dart';
import 'motion.dart';

/// Full-width pill button: primary (blue), green, outline, danger, and
/// dangerOutline.
///
/// [dangerOutline] — a coral-bordered, coral-text, transparent-background
/// button for a cautionary-but-not-final action (request a withdrawal,
/// stop a recovery, cancel something).
///
/// 2026 UI pass: pill shape, 54pt tall, squeeze-and-bounce on press (see
/// [Pressable]). A disabled filled button turns into a quiet grey pill
/// rather than a faded blue one, so "can't tap yet" reads at a glance.
enum AppButtonVariant { primary, green, outline, danger, dangerOutline }

class AppButton extends StatelessWidget {
  const AppButton({
    super.key,
    required this.label,
    required this.onPressed,
    this.variant = AppButtonVariant.primary,
    this.isLoading = false,
  });

  final String label;
  final VoidCallback? onPressed;
  final AppButtonVariant variant;

  /// Busy state: button disables and the label pulses — no spinner.
  /// Pass the in-progress verb via [label] (e.g. "Sending…").
  final bool isLoading;

  @override
  Widget build(BuildContext context) {
    final effectiveOnPressed = isLoading ? null : onPressed;
    final disabled = effectiveOnPressed == null && !isLoading;
    final filled = variant == AppButtonVariant.primary ||
        variant == AppButtonVariant.green ||
        variant == AppButtonVariant.danger;

    var (Color background, Color foreground, Color? borderColor) =
        switch (variant) {
      AppButtonVariant.primary => (AppColors.blue, Colors.white, null),
      AppButtonVariant.green => (AppColors.greenFill, AppColors.onGreen, null),
      AppButtonVariant.outline => (
          Colors.transparent,
          AppColors.ink,
          AppColors.line2,
        ),
      AppButtonVariant.danger => (AppColors.coral, Colors.white, null),
      AppButtonVariant.dangerOutline => (
          Colors.transparent,
          AppColors.coral,
          AppColors.coral.withValues(alpha: 0.45),
        ),
    };
    if (disabled && filled) {
      background = AppColors.navy700;
      foreground = AppColors.ink3;
    }

    return Semantics(
      button: true,
      enabled: effectiveOnPressed != null,
      child: Pressable(
        onTap: effectiveOnPressed,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 220),
          width: double.infinity,
          constraints: const BoxConstraints(minHeight: 54),
          padding: const EdgeInsets.symmetric(vertical: 15, horizontal: 18),
          alignment: Alignment.center,
          decoration: ShapeDecoration(
            color: background,
            shape: StadiumBorder(
              side: borderColor == null
                  ? BorderSide.none
                  : BorderSide(color: borderColor, width: 1.5),
            ),
          ),
          child: Opacity(
            opacity: disabled && !filled ? 0.5 : 1.0,
            child: isLoading
                ? BusyLabel(text: label, color: foreground)
                : Text(
                    label,
                    textAlign: TextAlign.center,
                    style: AppText.ui(
                        size: 16, weight: FontWeight.w700, color: foreground),
                  ),
          ),
        ),
      ),
    );
  }
}
