import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../theme/app_text.dart';
import 'motion.dart';

/// The header used at the top of most non-tab screens: an iPhone-style
/// back button ("‹ Back", or "‹ <previous screen>" via [backLabel]), an
/// optional centred title, and an optional right-hand slot.
///
/// Pass [step]/[totalSteps] on a multi-screen flow (onboarding, restore) to
/// show "STEP 4 OF 5" with a slim progress bar beneath — without it, a
/// 7-screen flow gives no sense of progress beyond "keep tapping Continue".
class ScreenNav extends StatelessWidget {
  const ScreenNav(
      {super.key,
      this.title,
      this.onBack,
      this.trailing,
      this.step,
      this.totalSteps,
      this.backLabel = 'Back'});

  final String? title;
  final VoidCallback? onBack;

  /// Optional right-aligned slot — e.g. Group Detail's "Chat" shortcut.
  final Widget? trailing;

  /// 1-indexed current step, paired with [totalSteps]. Omit both to get no
  /// progress bar.
  final int? step;
  final int? totalSteps;

  /// Text beside the back chevron. Name the screen it returns to where
  /// that helps ("Settings", "Faster unlocking"); defaults to "Back".
  final String backLabel;

  @override
  Widget build(BuildContext context) {
    final hasSteps = step != null && totalSteps != null;
    return Padding(
      padding: const EdgeInsets.only(top: 4, bottom: 14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(
            height: 44,
            child: Stack(
              alignment: Alignment.center,
              children: [
                if (title != null)
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 88),
                    child: Text(
                      title!,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      textAlign: TextAlign.center,
                      style: AppText.ui(size: 16, weight: FontWeight.w700),
                    ),
                  ),
                Row(
                  children: [
                    if (onBack != null)
                      Semantics(
                        button: true,
                        label: backLabel == 'Back' ? 'Back' : 'Back to $backLabel',
                        child: ExcludeSemantics(
                          child: Pressable(
                            onTap: onBack,
                            child: Padding(
                              // Pulls the chevron to the screen gutter while
                              // keeping a 44pt tap target.
                              padding: const EdgeInsets.fromLTRB(0, 10, 10, 10),
                              child: Row(
                                mainAxisSize: MainAxisSize.min,
                                children: [
                                  Transform.translate(
                                    offset: const Offset(-6, 0),
                                    child: Icon(Icons.chevron_left_rounded,
                                        color: AppColors.link, size: 30),
                                  ),
                                  Transform.translate(
                                    offset: const Offset(-8, 0),
                                    child: Text(
                                      backLabel,
                                      style: AppText.ui(
                                          size: 15.5,
                                          weight: FontWeight.w600,
                                          color: AppColors.link),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        ),
                      ),
                    const Spacer(),
                    if (trailing != null) trailing!,
                  ],
                ),
              ],
            ),
          ),
          if (hasSteps) ...[
            const SizedBox(height: 8),
            Semantics(
              label: 'Step $step of $totalSteps',
              child: ExcludeSemantics(
                child: Row(
                  children: [
                    Text('STEP $step OF $totalSteps', style: AppText.eyebrow()),
                    const SizedBox(width: 10),
                    for (var i = 0; i < totalSteps!; i++) ...[
                      if (i > 0) const SizedBox(width: 4),
                      Expanded(
                        child: AnimatedContainer(
                          duration: const Duration(milliseconds: 250),
                          height: 4,
                          decoration: BoxDecoration(
                            color:
                                i < step! ? AppColors.blue : AppColors.line2,
                            borderRadius: BorderRadius.circular(99),
                          ),
                        ),
                      ),
                    ],
                  ],
                ),
              ),
            ),
          ],
        ],
      ),
    );
  }
}
