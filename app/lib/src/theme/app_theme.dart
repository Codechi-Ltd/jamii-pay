import 'package:flutter/material.dart';

import 'app_colors.dart';
import 'app_text.dart';

/// Standard card/screen corner radius (grouped cards in the 2026 UI pass).
const double kRadius = 18.0;
const double kBtnRadius = 11.0;

ThemeData buildAppTheme() {
  return ThemeData(
    useMaterial3: true,
    scaffoldBackgroundColor: AppColors.navy900,
    colorScheme: ColorScheme(
      brightness: AppColors.brightness,
      surface: AppColors.navy900,
      onSurface: AppColors.ink,
      primary: AppColors.blue,
      onPrimary: Colors.white,
      secondary: AppColors.green,
      onSecondary: AppColors.onGreen,
      error: AppColors.coral,
      onError: Colors.white,
    ),
    textTheme: TextTheme(
      bodyMedium: AppText.ui(),
      bodySmall: AppText.ui(size: 13, color: AppColors.ink2),
    ),
    dividerColor: AppColors.line,
    appBarTheme: AppBarTheme(
      backgroundColor: AppColors.navy900,
      surfaceTintColor: Colors.transparent,
      elevation: 0,
    ),
    // One smooth, iPhone-style slide for every route on every platform
    // (Android's default zoom/fade felt abrupt between flow steps). It also
    // gives the edge-swipe back gesture.
    pageTransitionsTheme: const PageTransitionsTheme(
      builders: {
        TargetPlatform.android: CupertinoPageTransitionsBuilder(),
        TargetPlatform.iOS: CupertinoPageTransitionsBuilder(),
        TargetPlatform.macOS: CupertinoPageTransitionsBuilder(),
        TargetPlatform.windows: CupertinoPageTransitionsBuilder(),
        TargetPlatform.linux: CupertinoPageTransitionsBuilder(),
        TargetPlatform.fuchsia: CupertinoPageTransitionsBuilder(),
      },
    ),
    bottomSheetTheme: BottomSheetThemeData(
      backgroundColor: AppColors.navy800,
      surfaceTintColor: Colors.transparent,
      modalBackgroundColor: AppColors.navy800,
      showDragHandle: false,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(26)),
      ),
    ),
    // iOS-style switches: green when on, white thumb. Themed once here so
    // every `Switch` in the app follows the current palette.
    switchTheme: SwitchThemeData(
      thumbColor: WidgetStateProperty.resolveWith(
        (states) => states.contains(WidgetState.selected)
            ? Colors.white
            : (AppColors.isLight ? Colors.white : AppColors.ink2),
      ),
      trackColor: WidgetStateProperty.resolveWith(
        (states) => states.contains(WidgetState.selected)
            ? AppColors.greenFill
            : AppColors.navy600,
      ),
      trackOutlineColor: WidgetStateProperty.all(Colors.transparent),
    ),
  );
}
