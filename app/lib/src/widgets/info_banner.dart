import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../theme/app_text.dart';
import '../theme/app_theme.dart';

/// `.banner` — an icon + one line of explanatory copy. Used everywhere the
/// design calls for stating a security rationale plainly on-screen instead
/// of hiding it in a help centre.
enum BannerTone { info, success, warning, danger }

class InfoBanner extends StatelessWidget {
  const InfoBanner(
      {super.key,
      required this.icon,
      required this.text,
      this.tone = BannerTone.success});

  final IconData icon;
  final String text;
  final BannerTone tone;

  @override
  Widget build(BuildContext context) {
    // 2026 UI pass: every tone is a calm card with a small coloured icon
    // tile. Warnings no longer paint the whole box yellow (it read as
    // alarming and "generated"); only danger keeps a tinted background,
    // because that one should stop you.
    final (Color fill, Color tileBg, Color tileFg) = switch (tone) {
      BannerTone.success => (
          AppColors.navy800,
          AppColors.greenFill,
          AppColors.onGreen
        ),
      BannerTone.warning => (
          AppColors.navy800,
          AppColors.navy700,
          AppColors.isLight ? AppColors.amber : AppColors.ink2
        ),
      BannerTone.danger => (
          AppColors.coral.withValues(alpha: AppColors.isLight ? 0.08 : 0.14),
          AppColors.coral,
          Colors.white
        ),
      BannerTone.info => (AppColors.navy800, AppColors.blue, Colors.white),
    };

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: fill,
        border: AppColors.isLight && tone != BannerTone.danger
            ? Border.all(color: AppColors.line)
            : null,
        borderRadius: BorderRadius.circular(kRadius),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 30,
            height: 30,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: tileBg,
              borderRadius: BorderRadius.circular(9),
            ),
            child: Icon(icon, size: 16, color: tileFg),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Padding(
              padding: const EdgeInsets.only(top: 5),
              child: Text(text,
                  style: AppText.ui(
                      size: 13, color: AppColors.ink2, height: 1.5)),
            ),
          ),
        ],
      ),
    );
  }
}
