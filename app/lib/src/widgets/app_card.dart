import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../theme/app_theme.dart';
import 'motion.dart';

/// `.card` and its `.sel` / `.grn` / `.cor` / `.amb` variants.
enum AppCardVariant { plain, selected, green, coral, amber }

class AppCard extends StatelessWidget {
  const AppCard({
    super.key,
    required this.child,
    this.variant = AppCardVariant.plain,
    this.padding = const EdgeInsets.all(15),
    this.onTap,
  });

  final Widget child;
  final AppCardVariant variant;
  final EdgeInsets padding;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    // Plain cards carry no outline on the OLED theme (black page, near-black
    // card is enough contrast) and a soft lift on light themes.
    final (Color border, Color fill) = switch (variant) {
      AppCardVariant.plain => (
          AppColors.isLight ? AppColors.line : Colors.transparent,
          AppColors.navy800
        ),
      AppCardVariant.selected => (
          AppColors.blue,
          AppColors.blue.withValues(alpha: 0.102)
        ),
      AppCardVariant.green => (
          AppColors.green.withValues(alpha: 0.349),
          AppColors.green.withValues(alpha: 0.09)
        ),
      AppCardVariant.coral => (
          AppColors.coral.withValues(alpha: 0.349),
          AppColors.coral.withValues(alpha: 0.078)
        ),
      AppCardVariant.amber => (
          AppColors.amber.withValues(alpha: 0.349),
          AppColors.amber.withValues(alpha: 0.078)
        ),
    };

    final card = Container(
      width: double.infinity,
      padding: padding,
      decoration: BoxDecoration(
        color: fill,
        border: Border.all(color: border),
        borderRadius: BorderRadius.circular(kRadius),
        boxShadow: AppColors.isLight
            ? const [
                BoxShadow(
                    color: Color(0x0F0B1630),
                    blurRadius: 2,
                    offset: Offset(0, 1)),
                BoxShadow(
                    color: Color(0x0D0B1630),
                    blurRadius: 24,
                    offset: Offset(0, 8)),
              ]
            : null,
      ),
      child: child,
    );

    if (onTap == null) return card;
    return Semantics(
      button: true,
      child: Pressable(
        onTap: onTap,
        pressedScale: 0.98,
        child: card,
      ),
    );
  }
}
