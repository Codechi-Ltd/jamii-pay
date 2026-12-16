import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

/// Premium motion + haptic map (Rec #10).
///
/// One place for "how the app *feels*": every tactile moment goes through
/// here so timing stays consistent (150-300ms, transform/opacity only) and
/// reduced-motion users always get the calm fallback.
///
/// Map:
/// - select (tap chip, filter, option): selectionClick
/// - confirm (money sent, PIN ok, vote cast): mediumImpact
/// - received (money in): heavyImpact (respects silent mode — haptic only)
/// - error (wrong PIN, validation): vibrate (double-tap pattern)
class Haptics {
  const Haptics._();

  static Future<void> select() => HapticFeedback.selectionClick();
  static Future<void> confirm() => HapticFeedback.mediumImpact();
  static Future<void> received() => HapticFeedback.heavyImpact();
  static Future<void> error() => HapticFeedback.vibrate();
}

/// True when the OS asks for reduced motion — all scale/slide/rotation
/// must collapse to opacity-only fades (or instant appearance).
bool reduceMotion(BuildContext context) =>
    MediaQuery.of(context).disableAnimations ||
    MediaQuery.of(context).accessibleNavigation;

/// Premium pressable: squeezes in while the finger is down, then springs
/// back with a small overshoot on release (the 2026 UI pass's "press"
/// feel). Replaces dead `InkWell`-only cells (quick actions, cards) that
/// gave no physical acknowledgement — "did my tap land?" is terrifying with
/// money.
class Pressable extends StatefulWidget {
  const Pressable(
      {super.key,
      required this.child,
      this.onTap,
      this.borderRadius,
      this.pressedScale = 0.96,
      this.haptic = true});

  final Widget child;
  final VoidCallback? onTap;
  final BorderRadius? borderRadius;

  /// How far it squeezes in. Large surfaces (cards) look better at ~0.98.
  final double pressedScale;

  /// Set false when the caller already fires its own haptic.
  final bool haptic;

  @override
  State<Pressable> createState() => _PressableState();
}

class _PressableState extends State<Pressable> {
  bool _down = false;

  @override
  Widget build(BuildContext context) {
    final reduce = reduceMotion(context);
    return GestureDetector(
      behavior: HitTestBehavior.opaque,
      onTapDown: (_) {
        if (widget.onTap == null) return;
        setState(() => _down = true);
      },
      onTapUp: (_) {
        if (widget.onTap == null) return;
        setState(() => _down = false);
        if (widget.haptic) Haptics.select();
        widget.onTap!();
      },
      onTapCancel: () => setState(() => _down = false),
      child: AnimatedScale(
        scale: !reduce && _down ? widget.pressedScale : 1.0,
        // Quick in, springy out: the squeeze lands immediately under the
        // finger, the release bounces back.
        duration: _down
            ? const Duration(milliseconds: 90)
            : const Duration(milliseconds: 420),
        curve: _down ? Curves.easeOut : Curves.easeOutBack,
        child: AnimatedOpacity(
          opacity: _down ? 0.9 : 1.0,
          duration: const Duration(milliseconds: 120),
          child: widget.child,
        ),
      ),
    );
  }
}
