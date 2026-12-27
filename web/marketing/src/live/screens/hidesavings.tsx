// @ts-nocheck
// Generated from the HideSavings board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.num{font-variant-numeric:tabular-nums}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1),background-color .3s,color .3s;cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.96);transition-duration:.08s}
.opt{width:100%;border-radius:20px;box-sizing:border-box;padding:13px 14px;display:flex;align-items:center;gap:13px;font:inherit;text-align:left;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.34,1.56,.64,1),border-color .3s ease}
.opt:active{transform:scale(.97);transition-duration:.08s}
.ic{flex:none;width:40px;height:40px;border-radius:11px;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 -1px 0 rgba(0,0,0,.12),inset 0 1px 0 rgba(255,255,255,.22)}
.radio{flex:none;width:24px;height:24px;border-radius:999px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;transition:border-color .25s}
.radio i{width:12px;height:12px;border-radius:999px;animation:pop .4s cubic-bezier(.34,1.56,.64,1) both}
@keyframes pop{from{transform:scale(0)}to{transform:none}}
.seg{display:flex;padding:4px;border-radius:999px;gap:2px}
.seg button{flex:1;height:38px;border:0;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color .3s ease,color .3s ease,box-shadow .3s ease,transform .45s cubic-bezier(.34,1.56,.64,1)}
.seg button:active{transform:scale(.92);transition-duration:.06s}
.target{position:relative;border:0;background:transparent;color:inherit;font:inherit;padding:0;text-align:left;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
.target:active{transform:scale(.97);transition-duration:.06s}
.hbar{position:absolute;left:0;bottom:-8px;height:3px;border-radius:999px;width:0}
.hbar.go{width:100%;transition:width .5s linear}
.tdot{width:8px;height:8px;border-radius:999px;transition:background-color .2s,transform .35s cubic-bezier(.34,1.56,.64,1)}
.tdot.on{transform:scale(1.35)}
.rev{animation:rev .55s cubic-bezier(.34,1.3,.64,1) both}
@keyframes rev{from{opacity:0;max-height:0;transform:translateY(-8px)}to{opacity:1;max-height:80px;transform:none}}
.drain{height:3px;border-radius:999px;transform-origin:left;animation:drain linear both}
@keyframes drain{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.cardIn{animation:cardIn .5s cubic-bezier(.2,.8,.2,1) both}
@keyframes cardIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.fade{animation:fade .3s ease both}
@keyframes fade{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}
.shake{animation:shake .5s cubic-bezier(.36,.07,.19,.97) both}
@keyframes shake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}
.fld{width:100%;height:50px;box-sizing:border-box;border-radius:16px;padding:0 14px;font:inherit;font-size:15px;outline:none;transition:border-color .25s}
.spin{width:16px;height:16px;box-sizing:border-box;border-radius:999px;border:2px solid currentColor;border-right-color:transparent;animation:spin .7s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.isl{position:absolute;top:8px;left:50%;z-index:60;display:flex;align-items:center;gap:12px;height:56px;padding:0 22px 0 10px;box-sizing:border-box;border-radius:999px;background:#0B0B0F;border:1px solid rgba(255,255,255,.09);box-shadow:0 16px 40px rgba(0,0,0,.4);color:#F5F5F7;white-space:nowrap;transform-origin:50% 0;animation:islIn .7s cubic-bezier(.34,1.56,.64,1) both}
.isl.out{animation:islOut .34s cubic-bezier(.5,0,.9,.4) both}
@keyframes islIn{0%{opacity:0;transform:translateX(-50%) translateY(-22px) scale(.3,.55)}55%{opacity:1}100%{opacity:1;transform:translateX(-50%) scale(1)}}
@keyframes islOut{0%{opacity:1;transform:translateX(-50%) scale(1)}100%{opacity:0;transform:translateX(-50%) translateY(-16px) scale(.45,.7)}}
.isl-ic{position:relative;flex:none;width:36px;height:36px;border-radius:999px;background:#36C26A;display:flex;align-items:center;justify-content:center;animation:islPop .6s .12s cubic-bezier(.34,1.56,.64,1) both}
@keyframes islPop{0%{transform:scale(0)}100%{transform:scale(1)}}
.isl-ck{stroke-dasharray:22;stroke-dashoffset:22;animation:islDraw .42s .36s cubic-bezier(.65,0,.35,1) forwards}
@keyframes islDraw{to{stroke-dashoffset:0}}
.isl-c{display:flex;flex-direction:column;gap:1px;animation:islC .4s .22s ease-out both}
@keyframes islC{0%{opacity:0;transform:translateX(-8px)}100%{opacity:1;transform:none}}
.isl-c b{font-size:14px;font-weight:700}
.isl-s{font-size:12px;font-weight:600;color:#8B8B96}
@media (prefers-reduced-motion:reduce){.radio i,.rev,.cardIn,.fade,.shake{animation:none}.drain{animation:none}.isl,.isl *{animation-duration:.01s!important;animation-delay:0s!important}.press,.opt,.seg button,.target,.hbar.go{transition:none}}`;

class HideSavings extends Board {
  componentWillUnmount() {
    ['tA', 'tB', 'tC', 'tGap', 'tHold', 'tSave', 'tPh'].forEach(k => clearTimeout(this[k]));
    clearInterval(this.iRev);
  }
  renderVals() {
    const st = this.state || {};
    const light = (this.props.theme ?? 'dark') === 'light';
    const t = light
      ? {
          bg: '#F4F5F7',
          surf: '#FFFFFF',
          surf2: '#ECEEF2',
          ink: '#0B0B0F',
          ink2: '#4B4F5C',
          ink3: '#626775',
          line: '#ECEEF2',
          line2: '#D5D8E0',
          blue: '#1F5BD8',
          action: '#1F5BD8',
          green: '#12803F',
          coral: '#D93A35',
          okBg: 'rgba(18,128,63,.1)',
          revBg: 'rgba(18,128,63,.06)',
          revLine: 'rgba(18,128,63,.2)',
          selEdge: 'rgba(31,91,216,.55)',
          segOn: '#FFFFFF',
          segSh: '0 1px 3px rgba(11,22,48,.12)',
          btnLine: 'rgba(11,22,48,.12)',
          footLine: 'rgba(11,22,48,.06)',
          dotOff: '#D5D8E0',
          grey: '#8E8E93',
          shadow: '0 1px 2px rgba(11,22,48,.06), 0 8px 24px rgba(11,22,48,.05)',
        }
      : {
          bg: '#000000',
          surf: '#121214',
          surf2: '#1C1C20',
          ink: '#F5F5F7',
          ink2: '#A9A9B4',
          ink3: '#8B8B96',
          line: 'rgba(255,255,255,.06)',
          line2: '#3C3C44',
          blue: '#7FA6FF',
          action: '#2F6BFF',
          green: '#5FDB8E',
          coral: '#F0524D',
          okBg: 'rgba(95,219,142,.14)',
          revBg: 'rgba(95,219,142,.07)',
          revLine: 'rgba(95,219,142,.22)',
          selEdge: 'rgba(127,166,255,.6)',
          segOn: '#3A3A42',
          segSh: 'none',
          btnLine: 'rgba(255,255,255,.14)',
          footLine: 'rgba(255,255,255,.06)',
          dotOff: '#3C3C44',
          grey: '#6E6E76',
          shadow: 'none',
        };
    const buzz = p => {};
    const action = st.action || 'tap';
    const count = st.count || 3;
    const secs = st.secs || 20;
    const phrase = (st.phrase || '').trim();
    const got = st.got || 0;
    const revLeft = st.rev || 0;
    const hidden = !!st.hidden;

    const ct = st.ct || null;
    const islDo = (title, what) => {
      clearTimeout(this.tA);
      clearTimeout(this.tB);
      clearTimeout(this.tC);
      this.setState({ ct: null });
      this.tC = setTimeout(() => this.setState({ ct: { title, what, out: false } }), 30);
      this.tA = setTimeout(() => this.setState({ ct: { title, what, out: true } }), 2800);
      this.tB = setTimeout(() => this.setState({ ct: null }), 3150);
    };
    const reveal = () => {
      buzz([10, 40, 18]);
      clearInterval(this.iRev);
      clearTimeout(this.tGap);
      this.setState({ rev: secs, got: 0, revKey: (st.revKey || 0) + 1 });
      let left = secs;
      this.iRev = setInterval(() => {
        left -= 1;
        if (left <= 0) {
          clearInterval(this.iRev);
          this.setState({ rev: 0 });
        } else this.setState({ rev: left });
      }, 1000);
    };
    const bump = () => {
      if (revLeft) return;
      const n = got + 1;
      buzz(8);
      clearTimeout(this.tGap);
      if (n >= count) {
        reveal();
        return;
      }
      this.setState({ got: n });
      // Taps must come close together, or the count starts again.
      this.tGap = setTimeout(() => this.setState({ got: 0 }), action === 'hold' ? 2500 : 1500);
    };
    const reset = patch => {
      clearInterval(this.iRev);
      clearTimeout(this.tGap);
      this.setState(Object.assign({ got: 0, rev: 0, holding: false }, patch));
    };

    const howTo =
      action === 'tap'
        ? 'tap the balance ' + count + '×'
        : action === 'hold'
          ? 'long-press the balance ' + count + '×'
          : 'search "' + phrase + '" in Activity';
    const O = [
      {
        id: 'tap',
        title: 'Tap the balance',
        desc: 'Tap your everyday balance a set number of times',
        tile: '#2F6BFF',
        d: 'M9 11V5.5a1.5 1.5 0 0 1 3 0V10M12 9.5a1.5 1.5 0 0 1 3 0V11M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.8-2.4L4.5 15.5a1.6 1.6 0 0 1 2.4-2.1L9 15V11',
      },
      {
        id: 'hold',
        title: 'Long-press the balance',
        desc: 'Press and hold, repeated a set number of times',
        tile: '#36C26A',
        d: 'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2.5 1.5M9.5 2.5h5',
      },
      {
        id: 'search',
        title: 'Search a secret phrase',
        desc: 'Type a phrase you choose into Activity search',
        tile: t.grey,
        d: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
      },
    ];
    const isCount = action !== 'search';
    let tryText;
    if (revLeft) tryText = 'Revealed. It hides again by itself.';
    else if (action === 'search')
      tryText = phrase ? 'Type your phrase in the search box above' : 'Pick a phrase below first';
    else
      tryText =
        (action === 'tap' ? 'Tap' : 'Press and hold') +
        ' the balance ' +
        count +
        '×' +
        (got ? '  ·  ' + got + ' of ' + count : '');

    return {
      t,
      hidden,
      is: { search: action === 'search', count: isCount },
      tryText,
      showDots: isCount && !revLeft,
      tdots: Array.from({ length: count }, (_, i) => ({
        cls: i < got ? 'tdot on' : 'tdot',
        bg: i < got ? t.green : t.dotOff,
      })),
      targetAria: isCount
        ? 'Everyday balance, ' +
          (action === 'tap' ? 'tap' : 'press and hold') +
          ' ' +
          count +
          ' times to reveal savings'
        : 'Everyday balance',
      tap: () => {
        if (action === 'tap') bump();
      },
      holdStart: () => {
        if (action !== 'hold' || revLeft) return;
        clearTimeout(this.tHold);
        this.setState({ holding: true });
        this.tHold = setTimeout(() => {
          this.setState({ holding: false });
          bump();
        }, 500);
      },
      holdEnd: () => {
        if (action !== 'hold') return;
        clearTimeout(this.tHold);
        if ((this.state || {}).holding) this.setState({ holding: false });
      },
      hbarCls: st.holding ? 'hbar go' : 'hbar',
      onTry: e => {
        const v = e && e.target ? e.target.value : '';
        if (!revLeft && phrase && v.trim().toLowerCase() === phrase.toLowerCase()) reveal();
      },
      onPhrase: e => {
        const v = e && e.target ? e.target.value : '';
        if (v !== st.phrase) this.setState({ phrase: v, phrErr: false });
      },
      phrCls: st.phrErr ? 'shake' : '',
      phrLine: st.phrErr ? t.coral : t.line2,
      phrMsg: !!st.phrErr,
      rev: { on: !!revLeft, left: revLeft, dur: secs + 's' },
      opts: O.map((o, i) => {
        const on = action === o.id;
        return {
          title: o.title,
          desc: o.desc,
          tile: o.tile,
          d: o.d,
          on: String(on),
          isOn: on,
          edge: on ? t.selEdge : 'transparent',
          ring: on ? t.action : t.line2,
          delay: i * 50 + 'ms',
          go: () => {
            buzz(6);
            reset(
              o.id === 'search' && action !== 'search' ? { action: o.id, phrase: '', phrErr: false } : { action: o.id },
            );
          },
        };
      }),
      counts: [2, 3, 4, 5, 6].map(n => ({
        label: n + '×',
        on: String(n === count),
        bg: n === count ? t.segOn : 'transparent',
        fg: n === count ? t.ink : t.ink2,
        sh: n === count ? t.segSh : 'none',
        go: () => {
          buzz(5);
          reset({ count: n });
        },
      })),
      secs: [10, 20, 30, 60].map(s => ({
        label: s + 's',
        on: String(s === secs),
        bg: s === secs ? t.segOn : 'transparent',
        fg: s === secs ? t.ink : t.ink2,
        sh: s === secs ? t.segSh : 'none',
        go: () => {
          buzz(5);
          this.setState({ secs: s });
        },
      })),
      saving: !!st.saving,
      saveBtn: { label: st.saving ? 'Saving…' : hidden ? 'Update' : 'Hide savings', bg: t.action, fg: '#FFFFFF' },
      save: () => {
        if (st.saving) return;
        if (action === 'search' && !phrase) {
          buzz([12, 50, 12]);
          this.setState({ phrErr: false });
          clearTimeout(this.tPh);
          this.tPh = setTimeout(() => this.setState({ phrErr: true }), 10);
          return;
        }
        buzz(10);
        this.setState({ saving: true });
        clearTimeout(this.tSave);
        this.tSave = setTimeout(() => {
          buzz([10, 40, 18]);
          this.setState({ saving: false, hidden: true });
          islDo('Savings hidden', 'To reveal: ' + howTo + '.');
        }, 700);
      },
      stop: () => {
        buzz(10);
        this.setState({ hidden: false });
        islDo('Visible again', 'Savings shows on your home screen.');
      },
      toast: { on: !!ct, cls: ct && ct.out ? 'isl out' : 'isl', title: ct ? ct.title : '', what: ct ? ct.what : '' },
    };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <div
          style={{
            position: 'relative',
            width: '390px',
            height: '844px',
            boxSizing: 'border-box',
            background: v.t.bg,
            color: v.t.ink,
            fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{ flex: 'none', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          ></div>
          <div
            style={{
              flex: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '4px 16px 0 12px',
            }}
          >
            <button
              className="press"
              aria-label="Back to savings"
              style={{
                height: '44px',
                padding: '0 10px 0 4px',
                borderRadius: '999px',
                border: '0',
                background: 'transparent',
                color: v.t.blue,
                font: 'inherit',
                fontSize: '15px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '2px',
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 6l-6 6 6 6"></path>
              </svg>
              {'Savings'}
            </button>
            {v.hidden && (
              <>
                <span
                  className="fade"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    height: '28px',
                    padding: '0 12px',
                    borderRadius: '999px',
                    background: v.t.okBg,
                    color: v.t.green,
                    fontSize: '12.5px',
                    fontWeight: '700',
                  }}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 3l18 18M10.6 5.1A9.6 9.6 0 0 1 12 5c5 0 8.5 4.5 9.5 7a13 13 0 0 1-2.4 3.4M6.6 6.6A13 13 0 0 0 2.5 12c1 2.5 4.5 7 9.5 7a9.4 9.4 0 0 0 5.4-1.6"></path>
                  </svg>
                  {'Hidden now'}
                </span>
              </>
            )}
          </div>
          <div
            className="scr"
            style={{
              flex: '1',
              overflow: 'auto',
              padding: '6px 16px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', padding: '0 4px' }}>
              <h1
                style={{ margin: '0', fontWeight: '800', fontSize: '30px', letterSpacing: '-.7px', lineHeight: '1.12' }}
              >
                {'Choose how to reveal it'}
              </h1>
              <span style={{ fontSize: '14.5px', lineHeight: '1.5', color: v.t.ink2 }}>
                {'Savings disappears from your home screen. Only this action brings it back.'}
              </span>
            </div>
            <section
              aria-label="Try it"
              style={{
                borderRadius: '24px',
                background: v.t.surf,
                boxShadow: v.t.shadow,
                padding: '16px 18px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '12px', fontWeight: '800', letterSpacing: '1px', color: v.t.ink3 }}>
                  {'HOME SCREEN PREVIEW'}
                </span>
                <span style={{ fontSize: '12px', fontWeight: '700', color: v.t.blue }}>{'Try it'}</span>
              </div>
              {v.is.search && (
                <>
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      height: '42px',
                      padding: '0 12px',
                      borderRadius: '12px',
                      background: v.t.surf2,
                      color: v.t.ink3,
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4"></path>
                    </svg>
                    <input
                      type="search"
                      aria-label="Activity search"
                      placeholder="Search activity"
                      onInput={v.onTry}
                      style={{
                        flex: '1',
                        minWidth: '0',
                        border: '0',
                        outline: 'none',
                        background: 'transparent',
                        color: v.t.ink,
                        font: 'inherit',
                        fontSize: '14.5px',
                      }}
                    />
                  </label>
                </>
              )}
              <button
                className="target"
                onClick={v.tap}
                onPointerDown={v.holdStart}
                onPointerUp={v.holdEnd}
                onPointerLeave={v.holdEnd}
                aria-label={v.targetAria}
                style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
              >
                <span style={{ fontSize: '13px', color: v.t.ink2 }}>{'Everyday balance'}</span>
                <b
                  className="num"
                  style={{ fontSize: '38px', fontWeight: '800', letterSpacing: '-1.4px', lineHeight: '1.05' }}
                >
                  {'$85'}
                  <span style={{ fontSize: '24px', color: v.t.ink3 }}>{'.50'}</span>
                </b>
                <span className={v.hbarCls} style={{ background: v.t.green }}></span>
              </button>
              {v.rev.on && (
                <>
                  <div
                    className="rev"
                    role="status"
                    aria-live="polite"
                    style={{
                      overflow: 'hidden',
                      borderRadius: '16px',
                      background: v.t.revBg,
                      border: `1px solid ${v.t.revLine}`,
                      padding: '11px 14px 0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '9px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={v.t.green}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"></path>
                      </svg>
                      <span style={{ flex: '1', fontSize: '14px', fontWeight: '700' }}>{'Savings'}</span>
                      <b className="num" style={{ fontSize: '16px' }}>
                        {'$120.00'}
                      </b>
                      <span className="num" style={{ fontSize: '12px', fontWeight: '700', color: v.t.ink3 }}>
                        {v.rev.left}
                        {'s'}
                      </span>
                    </div>
                    <span
                      className="drain"
                      style={{ background: v.t.green, animationDuration: v.rev.dur, margin: '0 -14px' }}
                    ></span>
                  </div>
                </>
              )}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  minHeight: '20px',
                  paddingTop: '10px',
                  borderTop: `1px solid ${v.t.line}`,
                }}
              >
                <span style={{ flex: '1', fontSize: '13px', color: v.t.ink2 }}>{v.tryText}</span>
                {v.showDots && (
                  <>
                    <span aria-hidden="true" style={{ display: 'flex', gap: '6px' }}>
                      {v.tdots.map((d, i) => (
                        <Fragment key={i}>
                          <i className={d.cls} style={{ background: d.bg }}></i>
                        </Fragment>
                      ))}
                    </span>
                  </>
                )}
              </div>
            </section>
            <div
              role="radiogroup"
              aria-label="Reveal action"
              style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              {v.opts.map((o, i) => (
                <Fragment key={i}>
                  <button
                    className="opt cardIn"
                    role="radio"
                    aria-checked={o.on}
                    onClick={o.go}
                    style={{
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      border: `1.5px solid ${o.edge}`,
                      animationDelay: o.delay,
                    }}
                  >
                    {' '}
                    <span className="ic" style={{ background: o.tile, color: '#FFFFFF' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={o.d}></path>
                      </svg>
                    </span>{' '}
                    <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontSize: '15.5px', fontWeight: '700' }}>{o.title}</span>
                      <span style={{ fontSize: '12.5px', lineHeight: '1.4', color: v.t.ink2 }}>{o.desc}</span>
                    </span>{' '}
                    <span className="radio" style={{ border: `2px solid ${o.ring}` }}>
                      {o.isOn && (
                        <>
                          <i style={{ background: v.t.action }}></i>
                        </>
                      )}
                    </span>{' '}
                  </button>
                </Fragment>
              ))}
            </div>
            {v.is.search && (
              <>
                <div className="fade" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label
                    htmlFor="phr"
                    style={{ margin: '0 4px', fontSize: '13px', fontWeight: '600', color: v.t.ink3 }}
                  >
                    {'Your secret phrase'}
                  </label>
                  <div className={v.phrCls}>
                    <input
                      id="phr"
                      className="fld"
                      placeholder="e.g. blue kettle"
                      autoComplete="off"
                      onInput={v.onPhrase}
                      style={{ border: `1.5px solid ${v.phrLine}`, background: v.t.surf, color: v.t.ink }}
                    />
                  </div>
                  {v.phrMsg && (
                    <>
                      <span
                        className="fade"
                        role="alert"
                        style={{ margin: '0 4px', fontSize: '13px', fontWeight: '600', color: v.t.coral }}
                      >
                        {'Pick a phrase'}
                      </span>
                    </>
                  )}
                </div>
              </>
            )}
            {v.is.count && (
              <>
                <div className="fade" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ margin: '0 4px', fontSize: '13px', fontWeight: '600', color: v.t.ink3 }}>
                      {'How many times'}
                    </span>
                    <div
                      className="seg"
                      role="radiogroup"
                      aria-label="How many times"
                      style={{ background: v.t.surf2 }}
                    >
                      {v.counts.map((c, i) => (
                        <Fragment key={i}>
                          <button
                            role="radio"
                            aria-checked={c.on}
                            onClick={c.go}
                            style={{ background: c.bg, color: c.fg, boxShadow: c.sh }}
                          >
                            {c.label}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ margin: '0 4px', fontSize: '13px', fontWeight: '600', color: v.t.ink3 }}>
                      {'Stay visible for'}
                    </span>
                    <div
                      className="seg"
                      role="radiogroup"
                      aria-label="Stay visible for"
                      style={{ background: v.t.surf2 }}
                    >
                      {v.secs.map((c, i) => (
                        <Fragment key={i}>
                          <button
                            role="radio"
                            aria-checked={c.on}
                            onClick={c.go}
                            style={{ background: c.bg, color: c.fg, boxShadow: c.sh }}
                          >
                            {c.label}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
            <div style={{ display: 'flex', gap: '10px', padding: '2px 6px 0' }}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke={v.t.ink3}
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
                style={{ flex: 'none', marginTop: '1px' }}
              >
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M12 11v5M12 8h.01"></path>
              </svg>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.5', color: v.t.ink3 }}>
                {
                  'We build the actions; you pick the numbers. If you forget your own setting, savings is still reachable from Settings. This hides it from a casual glance, not from you.'
                }
              </p>
            </div>
          </div>
          <div
            style={{
              flex: 'none',
              padding: '10px 16px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              borderTop: `1px solid ${v.t.footLine}`,
            }}
          >
            <button
              className="press"
              onClick={v.save}
              style={{
                height: '56px',
                borderRadius: '999px',
                border: '0',
                background: v.saveBtn.bg,
                color: v.saveBtn.fg,
                font: 'inherit',
                fontSize: '16px',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              {v.saving && (
                <>
                  <span className="spin"></span>
                </>
              )}
              {v.saveBtn.label}
            </button>
            {v.hidden && (
              <>
                <button
                  className="press fade"
                  onClick={v.stop}
                  style={{
                    height: '52px',
                    borderRadius: '999px',
                    border: `1.5px solid ${v.t.btnLine}`,
                    background: 'transparent',
                    color: v.t.ink,
                    font: 'inherit',
                    fontSize: '15px',
                    fontWeight: '700',
                  }}
                >
                  {'Stop hiding'}
                </button>
              </>
            )}
          </div>
          {v.toast.on && (
            <>
              <div className={v.toast.cls} role="status" aria-live="polite">
                {' '}
                <span className="isl-ic">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#062012"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path className="isl-ck" d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                </span>{' '}
                <span className="isl-c">
                  <b>{v.toast.title}</b>
                  <span className="isl-s">{v.toast.what}</span>
                </span>{' '}
              </div>
            </>
          )}
        </div>
      </>
    );
  }
}

export default HideSavings;
