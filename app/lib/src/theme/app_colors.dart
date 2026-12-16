import 'package:flutter/material.dart';

/// Colour tokens. Fields are mutable and repointed by
/// [ThemeStore.setPreset] so every screen picks up a new palette on the
/// next rebuild — nothing here holds the *current* theme, it holds
/// whatever theme was last applied.
///
/// The token names (`navy900`…) predate the 2026 UI pass and are kept so no
/// screen has to change: read them as roles, not hues —
/// `navy900` = page background, `navy800` = card, `navy700` = raised
/// surface (chips, inputs, sheets), `navy600` = pressed/track.
abstract final class AppColors {
  static Color navy900 = _classicDark.navy900;
  static Color navy800 = _classicDark.navy800;
  static Color navy700 = _classicDark.navy700;
  static Color navy600 = _classicDark.navy600;

  static Color line = _classicDark.line;
  static Color line2 = _classicDark.line2;

  static Color ink = _classicDark.ink;
  static Color ink2 = _classicDark.ink2;
  static Color ink3 = _classicDark.ink3;

  /// Fill colour for primary buttons and selected states.
  static Color blue = _classicDark.blue;

  /// Blue for *text* on the page background (back buttons, links). On the
  /// dark theme the fill blue is too dim to read as text on black, so links
  /// get a lighter tint; on light themes it's the same as [blue].
  static Color link = _classicDark.link;

  /// Green for text, icons and amounts ("+$40.00", "Available").
  static Color green = _classicDark.green;

  /// Solid green for filled buttons and check badges. Paired with [onGreen].
  static Color greenFill = _classicDark.greenFill;

  static Color coral = _classicDark.coral;
  static Color amber = _classicDark.amber;

  /// Text colour that sits on top of green-filled surfaces (buttons,
  /// check marks).
  static Color onGreen = _classicDark.onGreen;

  static Brightness brightness = _classicDark.brightness;

  static bool get isLight => brightness == Brightness.light;

  static void apply(AppPalette palette) {
    brightness = palette.brightness;
    navy900 = palette.navy900;
    navy800 = palette.navy800;
    navy700 = palette.navy700;
    navy600 = palette.navy600;
    line = palette.line;
    line2 = palette.line2;
    ink = palette.ink;
    ink2 = palette.ink2;
    ink3 = palette.ink3;
    blue = palette.blue;
    link = palette.link;
    green = palette.green;
    greenFill = palette.greenFill;
    coral = palette.coral;
    amber = palette.amber;
    onGreen = palette.onGreen;
  }
}

enum AppThemePreset {
  classicDark('classic-dark', 'Classic Dark'),
  classicLight('classic-light', 'Classic Light'),
  oceanDark('ocean-dark', 'Ocean Dark'),
  oceanLight('ocean-light', 'Ocean Light');

  const AppThemePreset(this.id, this.label);
  final String id;
  final String label;

  AppPalette get palette => switch (this) {
        AppThemePreset.classicDark => _classicDark,
        AppThemePreset.classicLight => _classicLight,
        AppThemePreset.oceanDark => _oceanDark,
        AppThemePreset.oceanLight => _oceanLight,
      };

  static AppThemePreset fromId(String? id) => AppThemePreset.values
      .firstWhere((p) => p.id == id, orElse: () => AppThemePreset.classicDark);
}

/// One theme's full token set — field names match `AppColors` 1:1.
class AppPalette {
  const AppPalette({
    required this.navy900,
    required this.navy800,
    required this.navy700,
    required this.navy600,
    required this.line,
    required this.line2,
    required this.ink,
    required this.ink2,
    required this.ink3,
    required this.blue,
    required this.link,
    required this.green,
    required this.greenFill,
    required this.coral,
    required this.amber,
    required this.onGreen,
    required this.brightness,
  });

  final Color navy900, navy800, navy700, navy600;
  final Color line, line2;
  final Color ink, ink2, ink3;
  final Color blue, link, green, greenFill, coral, amber;
  final Color onGreen;
  final Brightness brightness;
}

/// OLED dark: true black page, near-black cards, soft white text.
const _classicDark = AppPalette(
  navy900: Color(0xFF000000),
  navy800: Color(0xFF121214),
  navy700: Color(0xFF1C1C20),
  navy600: Color(0xFF2A2A30),
  line: Color(0x12FFFFFF),
  line2: Color(0xFF3C3C44),
  ink: Color(0xFFF5F5F7),
  ink2: Color(0xFFA9A9B4),
  ink3: Color(0xFF8B8B96),
  blue: Color(0xFF2F6BFF),
  link: Color(0xFF7FA6FF),
  green: Color(0xFF5FDB8E),
  greenFill: Color(0xFF36C26A),
  coral: Color(0xFFF0524D),
  amber: Color(0xFFFFC23F),
  onGreen: Color(0xFF04210F),
  brightness: Brightness.dark,
);

/// Light: cool grey page, white cards, near-black text.
const _classicLight = AppPalette(
  navy900: Color(0xFFF4F5F7),
  navy800: Color(0xFFFFFFFF),
  navy700: Color(0xFFECEEF2),
  navy600: Color(0xFFDFE2E8),
  line: Color(0x140B1630),
  line2: Color(0xFFD5D8E0),
  ink: Color(0xFF0B0B0F),
  ink2: Color(0xFF4B4F5C),
  ink3: Color(0xFF626775),
  blue: Color(0xFF1F5BD8),
  link: Color(0xFF1F5BD8),
  green: Color(0xFF12803F),
  greenFill: Color(0xFF1E9E4F),
  coral: Color(0xFFD93A35),
  amber: Color(0xFF9A6200),
  onGreen: Color(0xFFFFFFFF),
  brightness: Brightness.light,
);

const _oceanDark = AppPalette(
  navy900: Color(0xFF0D1B2B),
  navy800: Color(0xFF16293F),
  navy700: Color(0xFF1E3550),
  navy600: Color(0xFF284566),
  line: Color(0x1AFFFFFF),
  line2: Color(0x30FFFFFF),
  ink: Color(0xFFEAF3FC),
  ink2: Color(0xFF9DB6D2),
  ink3: Color(0xFF6883A3),
  blue: Color(0xFF4DA3FF),
  link: Color(0xFF8CC4FF),
  green: Color(0xFF3ECF7E),
  greenFill: Color(0xFF36C26A),
  coral: Color(0xFFFF7050),
  amber: Color(0xFFFFC53D),
  onGreen: Color(0xFF06231A),
  brightness: Brightness.dark,
);

const _oceanLight = AppPalette(
  navy900: Color(0xFFEDF4FC),
  navy800: Color(0xFFFFFFFF),
  navy700: Color(0xFFDEEBF9),
  navy600: Color(0xFFC9DEF4),
  line: Color(0x1A0D2033),
  line2: Color(0x330D2033),
  ink: Color(0xFF0D2033),
  ink2: Color(0xFF42607E),
  ink3: Color(0xFF7A93AE),
  blue: Color(0xFF1E6FD9),
  link: Color(0xFF1E6FD9),
  green: Color(0xFF12945A),
  greenFill: Color(0xFF1E9E4F),
  coral: Color(0xFFD93A18),
  amber: Color(0xFFA9760A),
  onGreen: Color(0xFFFFFFFF),
  brightness: Brightness.light,
);
