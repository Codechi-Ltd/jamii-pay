import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../models/wallet.dart';
import '../state/wallet_store.dart';
import '../theme/app_colors.dart';
import '../theme/app_text.dart';
import '../widgets/app_button.dart';
import '../widgets/app_screen.dart';
import '../widgets/info_banner.dart';
import '../widgets/motion.dart';
import '../widgets/screen_nav.dart';

enum _CheckState { idle, tooShort, invalid, checking, error }

/// Onboarding 5/7 — "Pick your handle". Framed as a "payment name", not a
/// "wallet address" — the test for a good one is whether it can be said
/// out loud over a phone call, since that's how most get shared.
///
/// The user types their own base (this used to be hardcoded to the mockup's
/// `amina7k3n` demo persona for every signup — fixed so each person actually
/// gets their own name). Hits `GET /handles/availability` for real, debounced
/// while typing; matches the server's `is_valid_base` rule (3-20 lowercase
/// letters/digits) client-side so the error state is immediate, not a
/// round-trip.
class HandleScreen extends StatefulWidget {
  const HandleScreen({super.key, required this.onBack, required this.onClaim});

  final VoidCallback onBack;
  final ValueChanged<String> onClaim;

  @override
  State<HandleScreen> createState() => _HandleScreenState();
}

class _HandleScreenState extends State<HandleScreen> {
  final _controller = TextEditingController();
  Timer? _debounce;
  int _requestId = 0;

  _CheckState _state = _CheckState.tooShort;
  HandleAvailability? _availability;

  static final _validBase = RegExp(r'^[a-z0-9]{3,20}$');

  // --- Presentation-only state (2026 UI pass) ---
  // None of this changes what is checked or claimed; it only decides how
  // the screen looks while that happens.
  final _focus = FocusNode();

  /// Shows "Still checking — slow connection…" once a check has run 3s.
  Timer? _slowTimer;
  bool _slow = false;

  /// Bumped when someone taps the disabled Claim button, to shake it and
  /// turn its reason red.
  int _nudges = 0;

  @override
  void initState() {
    super.initState();
    _focus.addListener(() => setState(() {}));
  }

  @override
  void dispose() {
    _debounce?.cancel();
    _slowTimer?.cancel();
    _focus.dispose();
    _controller.dispose();
    super.dispose();
  }

  void _onChanged(String raw) {
    final base = raw.trim().toLowerCase();
    _debounce?.cancel();
    setState(() {
      _availability = null;
      if (base.isEmpty || base.length < 3) {
        _state = _CheckState.tooShort;
      } else if (!_validBase.hasMatch(base)) {
        _state = _CheckState.invalid;
      } else {
        _state = _CheckState.checking;
        _debounce =
            Timer(const Duration(milliseconds: 450), () => _check(base));
      }
    });
  }

  Future<void> _check(String base) async {
    final requestId = ++_requestId;
    try {
      final result =
          await context.read<WalletStore>().checkHandleAvailability(base);
      if (!mounted || requestId != _requestId) return;
      setState(() {
        _availability = result;
        _state = _CheckState.idle;
      });
    } catch (e) {
      if (!mounted || requestId != _requestId) return;
      setState(() => _state = _CheckState.error);
    }
  }

  void _selectSuggestion(String fullHandle) {
    final base = fullHandle.substring(0, fullHandle.length - 1);
    _controller.text = base;
    _controller.selection = TextSelection.collapsed(offset: base.length);
    _onChanged(base);
  }

  // --- Presentation helpers ---

  void _armSlowNote() {
    _slowTimer?.cancel();
    setState(() => _slow = false);
    if (_state != _CheckState.checking) return;
    _slowTimer = Timer(const Duration(seconds: 3), () {
      if (mounted && _state == _CheckState.checking) {
        setState(() => _slow = true);
      }
    });
  }

  void _typed(String raw) {
    _nudges = 0;
    _onChanged(raw);
    _armSlowNote();
  }

  void _pickSuggestion(String fullHandle) {
    _nudges = 0;
    _selectSuggestion(fullHandle);
    _armSlowNote();
  }

  /// Same request as before; the status line just shows "Checking…" while
  /// it runs instead of keeping the old error on screen.
  void _retry(String base) {
    setState(() => _state = _CheckState.checking);
    _armSlowNote();
    _check(base);
  }

  void _nudge() {
    Haptics.error();
    setState(() => _nudges++);
  }

  @override
  Widget build(BuildContext context) {
    final available = _availability?.available ?? false;
    final checkDigit = _availability?.checkDigit ?? '';
    final suggestions = _availability?.suggestions ?? const [];
    final base = _controller.text.trim().toLowerCase();
    final taken = _state == _CheckState.idle && !available;
    final bad = _state == _CheckState.invalid || taken;

    final Color fieldBorder = bad
        ? AppColors.coral
        : (available
            ? AppColors.greenFill
            : (_focus.hasFocus ? AppColors.blue : AppColors.line));

    const claimLabel = 'Claim this name';
    final String whyNot = switch (_state) {
      _CheckState.tooShort => 'Type at least 3 characters',
      _CheckState.invalid => 'Use lowercase letters and numbers only',
      _CheckState.checking => 'Checking if it’s free…',
      _CheckState.error => 'Couldn’t check — tap Retry',
      _CheckState.idle => suggestions.isNotEmpty
          ? 'That name is taken — pick a suggestion'
          : 'That name is taken — try another',
    };

    return AppScreen(
      footer: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (!available)
            Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: Text(
                whyNot,
                textAlign: TextAlign.center,
                style: AppText.ui(
                    size: 12.5,
                    weight: FontWeight.w600,
                    color: _nudges > 0 ? AppColors.coral : AppColors.ink3),
              ),
            ),
          _Shake(
            count: _nudges,
            child: available
                ? AppButton(
                    label: claimLabel,
                    variant: AppButtonVariant.green,
                    onPressed: () => widget.onClaim('$base$checkDigit'),
                  )
                : GestureDetector(
                    behavior: HitTestBehavior.opaque,
                    onTap: _nudge,
                    child: const IgnorePointer(
                      child: AppButton(
                        label: claimLabel,
                        variant: AppButtonVariant.green,
                        onPressed: null,
                      ),
                    ),
                  ),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          ScreenNav(
              onBack: widget.onBack,
              step: 4,
              totalSteps: 5,
              backLabel: 'Faster unlocking'),
          Text('Your payment name', style: AppText.screenTitle()),
          const SizedBox(height: 8),
          Text(
            'This is what people type to pay you. Choose something you can say out loud over the phone.',
            style: AppText.screenSub(),
          ),
          const SizedBox(height: 18),
          AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            decoration: BoxDecoration(
              color: AppColors.navy800,
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: fieldBorder, width: 1.5),
              boxShadow: _focus.hasFocus && !bad && !available
                  ? [
                      BoxShadow(
                          color: AppColors.blue.withValues(alpha: 0.2),
                          spreadRadius: 4),
                    ]
                  : null,
            ),
            child: Column(
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 10, 14, 10),
                  child: Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _controller,
                          focusNode: _focus,
                          onChanged: _typed,
                          autofocus: true,
                          autocorrect: false,
                          enableSuggestions: false,
                          textCapitalization: TextCapitalization.none,
                          maxLength: 20,
                          textInputAction: TextInputAction.done,
                          cursorColor: AppColors.blue,
                          style: AppText.mono(
                              size: 22,
                              weight: FontWeight.w700,
                              letterSpacing: 1),
                          decoration: InputDecoration(
                            border: InputBorder.none,
                            isDense: true,
                            counterText: '',
                            contentPadding:
                                const EdgeInsets.symmetric(vertical: 6),
                            hintText: 'yourname',
                            hintStyle: AppText.mono(
                                size: 22,
                                weight: FontWeight.w700,
                                letterSpacing: 1,
                                color: AppColors.ink3),
                          ),
                        ),
                      ),
                      if (checkDigit.isNotEmpty)
                        _CheckCharacter(character: checkDigit),
                      if (base.isNotEmpty) ...[
                        const SizedBox(width: 10),
                        Text('${base.length}/20',
                            style: AppText.ui(
                                size: 12,
                                weight: FontWeight.w600,
                                color: AppColors.ink3)),
                      ],
                    ],
                  ),
                ),
                if (available && checkDigit.isNotEmpty)
                  Container(
                    padding: const EdgeInsets.fromLTRB(16, 11, 16, 11),
                    decoration: BoxDecoration(
                      border: Border(top: BorderSide(color: AppColors.line)),
                    ),
                    child: Row(
                      children: [
                        Text('People will type',
                            style:
                                AppText.ui(size: 13, color: AppColors.ink2)),
                        const Spacer(),
                        Text.rich(
                          TextSpan(children: [
                            TextSpan(text: base),
                            TextSpan(
                                text: checkDigit,
                                style: TextStyle(color: AppColors.green)),
                          ]),
                          style: AppText.mono(
                              size: 14, weight: FontWeight.w700),
                        ),
                      ],
                    ),
                  ),
              ],
            ),
          ),
          const SizedBox(height: 10),
          _StatusLine(
            state: _state,
            available: available,
            slow: _slow,
            hasSuggestions: suggestions.isNotEmpty,
            onRetry: () => _retry(base),
          ),
          if (suggestions.isNotEmpty) ...[
            const SizedBox(height: 14),
            Text('Suggestions',
                style: AppText.ui(
                    size: 13, weight: FontWeight.w700, color: AppColors.ink3)),
            const SizedBox(height: 10),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                for (final full in suggestions)
                  _SuggestionPill(
                    base: full.substring(0, full.length - 1),
                    checkDigit: full.substring(full.length - 1),
                    onTap: () => _pickSuggestion(full),
                  ),
              ],
            ),
          ],
          const SizedBox(height: 16),
          const InfoBanner(
            icon: Icons.verified_user_outlined,
            tone: BannerTone.info,
            text:
                'The last character is added automatically. It catches mistakes if someone types your '
                'name wrong.',
          ),
          const SizedBox(height: 12),
        ],
      ),
    );
  }
}

/// The server-added check character, shown as a green box beside the name.
class _CheckCharacter extends StatelessWidget {
  const _CheckCharacter({required this.character});
  final String character;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      label: 'Check character $character, added automatically',
      child: ExcludeSemantics(
        child: TweenAnimationBuilder<double>(
          tween: Tween(begin: reduceMotion(context) ? 1 : 0.4, end: 1),
          duration: const Duration(milliseconds: 450),
          curve: Curves.easeOutBack,
          builder: (context, scale, child) =>
              Transform.scale(scale: scale, child: child),
          child: Container(
            constraints: const BoxConstraints(minWidth: 34),
            height: 34,
            padding: const EdgeInsets.symmetric(horizontal: 8),
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: AppColors.green.withValues(alpha: 0.14),
              borderRadius: BorderRadius.circular(10),
            ),
            child: Text(character,
                style: AppText.mono(
                    size: 20,
                    weight: FontWeight.w700,
                    color: AppColors.green)),
          ),
        ),
      ),
    );
  }
}

class _SuggestionPill extends StatelessWidget {
  const _SuggestionPill(
      {required this.base, required this.checkDigit, required this.onTap});
  final String base;
  final String checkDigit;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      button: true,
      label: 'Use $base$checkDigit',
      child: ExcludeSemantics(
        child: Pressable(
          onTap: onTap,
          child: Container(
            height: 42,
            padding: const EdgeInsets.symmetric(horizontal: 16),
            alignment: Alignment.center,
            decoration: ShapeDecoration(
              color: AppColors.navy800,
              shape: StadiumBorder(
                  side: BorderSide(color: AppColors.line, width: 1.5)),
            ),
            child: Text.rich(
              TextSpan(children: [
                TextSpan(text: base),
                TextSpan(
                    text: checkDigit,
                    style: TextStyle(color: AppColors.green)),
              ]),
              style: AppText.mono(
                  size: 15, weight: FontWeight.w700, letterSpacing: 0.5),
            ),
          ),
        ),
      ),
    );
  }
}

/// A short side-to-side shake, replayed each time [count] goes up.
class _Shake extends StatelessWidget {
  const _Shake({required this.count, required this.child});
  final int count;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    if (count == 0 || reduceMotion(context)) return child;
    return TweenAnimationBuilder<double>(
      key: ValueKey(count),
      tween: Tween(begin: 0, end: 1),
      duration: const Duration(milliseconds: 450),
      builder: (context, t, child) => Transform.translate(
        offset: Offset(math.sin(t * math.pi * 6) * 8 * (1 - t), 0),
        child: child,
      ),
      child: child,
    );
  }
}

class _StatusLine extends StatelessWidget {
  const _StatusLine(
      {required this.state,
      required this.available,
      required this.slow,
      required this.hasSuggestions,
      required this.onRetry});
  final _CheckState state;
  final bool available;
  final bool slow;
  final bool hasSuggestions;
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) {
    final (Widget? icon, String text, Color color) = switch (state) {
      _CheckState.tooShort => (null, 'At least 3 characters.', AppColors.ink3),
      _CheckState.invalid => (
          _badge(AppColors.coral, Icons.priority_high_rounded),
          'Lowercase letters and numbers only.',
          AppColors.coral
        ),
      _CheckState.checking => (
          SizedBox(
            width: 14,
            height: 14,
            child: CircularProgressIndicator(
                strokeWidth: 2, color: AppColors.ink3),
          ),
          slow ? 'Still checking — slow connection…' : 'Checking…',
          AppColors.ink3
        ),
      _CheckState.error => (
          _badge(AppColors.coral, Icons.priority_high_rounded),
          'Could not reach the server.',
          AppColors.coral
        ),
      _CheckState.idle => available
          ? (
              _badge(AppColors.greenFill, Icons.check_rounded,
                  fg: AppColors.onGreen),
              'Available',
              AppColors.green
            )
          : (
              _badge(AppColors.coral, Icons.priority_high_rounded),
              hasSuggestions
                  ? 'Already taken — try one of these'
                  : 'Already taken',
              AppColors.coral
            ),
    };

    return Semantics(
      liveRegion: true,
      child: ConstrainedBox(
        constraints: const BoxConstraints(minHeight: 30),
        child: Row(
          children: [
            const SizedBox(width: 4),
            if (icon != null) ...[icon, const SizedBox(width: 8)],
            Flexible(
              child: Text(text,
                  style: AppText.ui(
                      size: 13.5, weight: FontWeight.w600, color: color)),
            ),
            if (state == _CheckState.error) ...[
              const SizedBox(width: 10),
              Pressable(
                onTap: onRetry,
                child: Container(
                  height: 30,
                  padding: const EdgeInsets.symmetric(horizontal: 12),
                  alignment: Alignment.center,
                  decoration: ShapeDecoration(
                    color: AppColors.navy700,
                    shape: const StadiumBorder(),
                  ),
                  child: Text('Retry',
                      style: AppText.ui(
                          size: 13,
                          weight: FontWeight.w700,
                          color: AppColors.link)),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  static Widget _badge(Color bg, IconData icon, {Color fg = Colors.white}) =>
      Container(
        width: 18,
        height: 18,
        alignment: Alignment.center,
        decoration: BoxDecoration(color: bg, shape: BoxShape.circle),
        child: Icon(icon, size: 12, color: fg),
      );
}
