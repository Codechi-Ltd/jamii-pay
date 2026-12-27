// @ts-nocheck
// Generated from the Handle board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.mono{font-family:'JetBrains Mono',monospace;font-weight:700}
.eyebrow{font:700 11px 'JetBrains Mono',monospace;letter-spacing:1.8px}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1),background-color .25s,color .25s,opacity .25s,border-color .25s;cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.96);transition-duration:.07s}
.press[aria-disabled="true"]{cursor:not-allowed}
.fld{transition:border-color .2s,box-shadow .2s}
.fld:not(.bad):focus-within{border-color:var(--fc)!important;box-shadow:0 0 0 4px var(--fr)}
.fld input{outline:none}
.fld input::placeholder{color:var(--ph)}
.chipIn{animation:chipIn .5s cubic-bezier(.34,1.56,.64,1) both}
@keyframes chipIn{from{opacity:0;transform:scale(.4) rotate(-12deg)}to{opacity:1;transform:none}}
.ok{animation:okIn .45s cubic-bezier(.34,1.56,.64,1) both}
@keyframes okIn{from{transform:scale(0)}to{transform:none}}
.spinS{width:14px;height:14px;box-sizing:border-box;border-radius:999px;border:2.2px solid currentColor;border-right-color:transparent;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.banIn{animation:banIn .4s cubic-bezier(.34,1.3,.64,1) both}
@keyframes banIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.rowIn{animation:rowIn .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes rowIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.rise{animation:rise .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.shake{animation:shake .5s cubic-bezier(.36,.07,.19,.97) both}
.shake2{animation:shake2 .5s cubic-bezier(.36,.07,.19,.97) both}
@keyframes shake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}
@keyframes shake2{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}
@media (prefers-reduced-motion:reduce){.chipIn,.ok,.banIn,.rowIn,.rise,.shake,.shake2{animation:none}.press,.fld{transition:none}}`;

class Handle extends Board {
  componentDidMount() {}
  componentWillUnmount() {
    clearTimeout(this.tD);
    clearTimeout(this.tN);
    clearTimeout(this.tS);
    clearTimeout(this.tTip);
  }
  setEl(id, v) {
    try {
      const el = this.root.getElementById(id);
      if (el) el.value = v;
    } catch (e) {}
  }
  buzz(p) {}
  // Same rule as the app and server: 3-20 lowercase letters or digits.
  check(raw) {
    const base = String(raw || '')
      .trim()
      .toLowerCase();
    clearTimeout(this.tD);
    clearTimeout(this.tN);
    clearTimeout(this.tS);
    this.req = (this.req || 0) + 1;
    const id = this.req;
    if (base.length < 3) {
      this.setState({ base, cs: 'short', av: null, slow: false, claimShake: 0 });
      return;
    }
    if (!/^[a-z0-9]{3,20}$/.test(base)) {
      this.setState({ base, cs: 'invalid', av: null, slow: false, claimShake: 0 });
      return;
    }
    this.setState({ base, cs: 'checking', av: null, slow: false, claimShake: 0 });
    // Debounce like the app (450 ms), then a stand-in for GET /handles/availability.
    this.tD = setTimeout(() => {
      const net = (this.state && this.state.net) || 'ok';
      const lat = net === 'slow' ? 4200 : 600;
      if (net === 'slow')
        this.tS = setTimeout(() => {
          if (this.req === id) this.setState({ slow: true });
        }, 3000);
      this.tN = setTimeout(() => {
        if (this.req !== id) return;
        clearTimeout(this.tS);
        if (net === 'off') {
          this.buzz([12, 50, 12]);
          this.setState({ cs: 'error', slow: false });
          return;
        }
        const TAKEN = ['james', 'john', 'mary', 'jamii', 'jamiipay', 'admin', 'pay'];
        const available = !TAKEN.includes(base);
        this.buzz(available ? [8, 30, 12] : 6);
        this.setState({ cs: 'idle', slow: false, av: { available, base } });
      }, lat);
    }, 450);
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
          line2: '#D5D8E0',
          blue: '#1F5BD8',
          action: '#1F5BD8',
          green: '#12803F',
          greenBg: 'rgba(18,128,63,.1)',
          greenBtn: '#1E9E4F',
          onGreen: '#FFFFFF',
          coral: '#D93A35',
          coralSolid: '#D93A35',
          focusRing: 'rgba(31,91,216,.16)',
          fieldLine: 'rgba(11,22,48,.1)',
          chipLine: 'rgba(11,22,48,.08)',
          sep: 'rgba(11,22,48,.08)',
          coralBg: 'rgba(217,58,53,.09)',
          shadow: '0 1px 2px rgba(11,22,48,.06), 0 8px 24px rgba(11,22,48,.05)',
        }
      : {
          bg: '#000000',
          surf: '#121214',
          surf2: '#1C1C20',
          ink: '#F5F5F7',
          ink2: '#A9A9B4',
          ink3: '#8B8B96',
          line2: '#3C3C44',
          blue: '#7FA6FF',
          action: '#2F6BFF',
          green: '#5FDB8E',
          greenBg: 'rgba(95,219,142,.14)',
          greenBtn: '#36C26A',
          onGreen: '#04210F',
          coral: '#F0524D',
          coralSolid: '#E5443F',
          focusRing: 'rgba(47,107,255,.25)',
          fieldLine: 'rgba(255,255,255,.08)',
          chipLine: 'rgba(255,255,255,.1)',
          sep: 'rgba(255,255,255,.07)',
          coralBg: 'rgba(240,82,77,.14)',
          shadow: 'none',
        };
    const cs = st.cs || 'short';
    const base = st.base || '';
    const av = st.av;
    const available = cs === 'idle' && !!av && av.available;
    const taken = cs === 'idle' && !!av && !av.available;
    // Demo stand-in for the server's check character.
    const KNOWN = { amina: '7' };
    const AL = 'abcdefghjkmnpqrstuvwxyz23456789';
    const ck = b => KNOWN[b] || AL[b.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) % AL.length];
    const sugBases = taken ? [base + 'h2', base + 'u3', base + 'ex'].map(b => b.slice(0, 20)) : [];
    const net = st.net || 'ok';
    const NETS = ['ok', 'slow', 'off'];
    const NL = { ok: 'Demo: all good', slow: 'Demo: slow network', off: 'Demo: no connection' };
    const S = {
      short: { text: 'At least 3 characters.', c: t.ink3 },
      invalid: { text: 'Lowercase letters and numbers only.', c: t.coral, cross: true },
      checking: { text: st.slow ? 'Still checking, slow connection…' : 'Checking…', c: t.ink3, spin: true },
      error: { text: 'Could not reach the server.', c: t.coral, cross: true, retry: true },
      idle: available
        ? { text: 'Available', c: t.green, tick: true }
        : { text: 'Already taken, try one of these', c: t.coral, cross: true },
    }[cs];
    const WHY = {
      short: 'Type at least 3 characters',
      invalid: 'Use lowercase letters and numbers only',
      checking: 'Checking if it’s free…',
      error: 'Couldn’t check, tap Retry',
      idle: 'That name is taken, pick a suggestion',
    };
    const shakeN = st.claimShake || 0;
    return {
      t,
      seg: [0, 1, 2, 3, 4].map(i => ({ c: i < 4 ? t.action : t.line2 })),
      demo: {
        on: net !== 'ok' ? 'true' : 'false',
        label: NL[net],
        bg: net === 'ok' ? t.surf2 : t.coralBg,
        fg: net === 'ok' ? t.ink3 : t.coral,
        go: () => {
          this.buzz(5);
          const n = NETS[(NETS.indexOf(net) + 1) % NETS.length];
          this.setState({ net: n });
          this.check(base);
        },
      },
      back: () => {
        this.buzz(6);
        clearTimeout(this.tTip);
        this.setState({ tip: 'Back to Faster unlocking →' });
        this.tTip = setTimeout(() => this.setState({ tip: '' }), 1600);
      },
      onType: e => {
        const v = (e && e.target && e.target.value) || '';
        this.check(v);
      },
      retry: () => {
        this.buzz(6);
        this.check(base);
      },
      count: base.length ? base.length + '/20' : '',
      fld: {
        cls: cs === 'invalid' || taken ? 'bad' : '',
        line: cs === 'invalid' || taken ? t.coral : available ? t.greenBtn : t.fieldLine,
      },
      chip: available
        ? { on: true, ch: ck(base), aria: 'Check character ' + ck(base) + ', added automatically' }
        : { on: false, ch: '', aria: '' },
      full: available ? { on: true, base, ch: ck(base) } : { on: false, base: '', ch: '' },
      status: { text: S.text, c: S.c, spin: !!S.spin, tick: !!S.tick, cross: !!S.cross, retry: !!S.retry },
      sug: {
        on: taken,
        list: sugBases.map((b, i) => ({
          base: b,
          ch: ck(b),
          d: i * 60 + 'ms',
          aria: 'Use ' + b + ck(b),
          go: () => {
            this.buzz(8);
            this.setEl('hb', b);
            this.check(b);
          },
        })),
      },
      tip: { on: !!st.tip, label: st.tip || '' },
      cta: available
        ? { dis: 'false', bg: t.greenBtn, fg: t.onGreen, cls: '', why: false, whyText: '', whyC: t.ink3 }
        : {
            dis: 'true',
            bg: t.surf2,
            fg: t.ink3,
            cls: shakeN ? (shakeN % 2 ? 'shake' : 'shake2') : '',
            why: true,
            whyText: WHY[cs],
            whyC: shakeN ? t.coral : t.ink3,
          },
      claim: () => {
        if (!available) {
          this.buzz([12, 50, 12]);
          this.setState({ claimShake: shakeN + 1 });
          return;
        }
        this.buzz([10, 40, 18]);
        clearTimeout(this.tTip);
        this.setState({ tip: 'Next: Recovery (step 5 of 5) →' });
        this.tTip = setTimeout(() => this.setState({ tip: '' }), 1800);
      },
    };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <div
          style={{
            '--fc': v.t.action,
            '--fr': v.t.focusRing,
            '--ph': v.t.ink3,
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
              minHeight: '48px',
              padding: '4px 12px 0 8px',
            }}
          >
            <button
              className="press"
              onClick={v.back}
              aria-label="Back to Faster unlocking"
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
              {'Faster unlocking'}
            </button>
            <button
              className="press"
              onClick={v.demo.go}
              aria-pressed={v.demo.on}
              style={{
                height: '28px',
                padding: '0 10px',
                borderRadius: '999px',
                border: '0',
                background: v.demo.bg,
                color: v.demo.fg,
                font: 'inherit',
                fontSize: '11px',
                fontWeight: '700',
                visibility: 'hidden',
              }}
            >
              {v.demo.label}
            </button>
          </div>
          <div
            className="scr"
            style={{
              flex: '1',
              minHeight: '0',
              overflow: 'auto',
              padding: '2px 16px 16px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ margin: '0 4px 12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="eyebrow" style={{ color: v.t.ink3 }}>
                {'STEP 4 OF 5'}
              </span>
              <span
                style={{ flex: '1', display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '4px' }}
                aria-hidden="true"
              >
                {v.seg.map((g, i) => (
                  <Fragment key={i}>
                    <span style={{ height: '4px', borderRadius: '4px', background: g.c }}></span>
                  </Fragment>
                ))}
              </span>
            </div>
            <h1
              style={{
                margin: '0 4px',
                fontSize: '30px',
                fontWeight: '800',
                letterSpacing: '-.8px',
                lineHeight: '1.12',
              }}
            >
              {'Your payment name'}
            </h1>
            <span style={{ margin: '8px 4px 0', fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}>
              {'This is what people type to pay you. Choose something you can say out loud over the phone.'}
            </span>
            <div
              className={`fld ${v.fld.cls}`}
              style={{
                marginTop: '18px',
                borderRadius: '20px',
                background: v.t.surf,
                border: `1.5px solid ${v.fld.line}`,
                boxShadow: v.t.shadow,
                overflow: 'hidden',
              }}
            >
              {' '}
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '14px 14px 14px 16px',
                  cursor: 'text',
                }}
              >
                <input
                  id="hb"
                  maxLength={20}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck="false"
                  placeholder="yourname"
                  aria-label="Payment name"
                  aria-describedby="hbStatus"
                  onInput={v.onType}
                  style={{
                    flex: '1',
                    minWidth: '0',
                    height: '34px',
                    border: '0',
                    background: 'transparent',
                    color: v.t.ink,
                    font: "700 22px 'JetBrains Mono', monospace",
                    letterSpacing: '1px',
                    padding: '0',
                  }}
                />
                {v.chip.on && (
                  <>
                    <span
                      className="chipIn mono"
                      aria-label={v.chip.aria}
                      style={{
                        flex: 'none',
                        minWidth: '34px',
                        height: '34px',
                        padding: '0 8px',
                        boxSizing: 'border-box',
                        borderRadius: '10px',
                        background: v.t.greenBg,
                        color: v.t.green,
                        fontSize: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {v.chip.ch}
                    </span>
                  </>
                )}
                <span style={{ flex: 'none', fontSize: '12px', fontWeight: '600', color: v.t.ink3 }} aria-hidden="true">
                  {v.count}
                </span>
              </label>{' '}
              {v.full.on && (
                <>
                  {' '}
                  <div
                    className="rise"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '11px 16px',
                      borderTop: `1px solid ${v.t.sep}`,
                      fontSize: '13px',
                      color: v.t.ink2,
                    }}
                  >
                    <span>{'People will type'}</span>
                    <span style={{ flex: '1' }}></span>
                    <span className="mono" style={{ fontSize: '14px', color: v.t.ink }}>
                      {v.full.base}
                      <span style={{ color: v.t.green }}>{v.full.ch}</span>
                    </span>
                  </div>{' '}
                </>
              )}{' '}
            </div>
            <div
              id="hbStatus"
              role="status"
              aria-live="polite"
              style={{
                margin: '10px 6px 0',
                minHeight: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13.5px',
                fontWeight: '600',
                color: v.status.c,
              }}
            >
              {v.status.spin && (
                <>
                  <span className="spinS"></span>
                </>
              )}
              {v.status.tick && (
                <>
                  <span
                    className="ok"
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '999px',
                      background: v.t.greenBtn,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={v.t.onGreen}
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                  </span>
                </>
              )}
              {v.status.cross && (
                <>
                  <span
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '999px',
                      background: v.t.coralSolid,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M12 7v6M12 17h.01"></path>
                    </svg>
                  </span>
                </>
              )}
              <span>{v.status.text}</span>
              {v.status.retry && (
                <>
                  <button
                    className="press"
                    onClick={v.retry}
                    style={{
                      marginLeft: '2px',
                      height: '30px',
                      padding: '0 12px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.t.surf2,
                      color: v.t.blue,
                      font: 'inherit',
                      fontSize: '13px',
                      fontWeight: '700',
                    }}
                  >
                    {'Retry'}
                  </button>
                </>
              )}
            </div>
            {v.sug.on && (
              <>
                <div
                  className="banIn"
                  style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}
                >
                  <span style={{ margin: '0 4px', fontSize: '13px', fontWeight: '700', color: v.t.ink3 }}>
                    {'Suggestions'}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {v.sug.list.map((s, i) => (
                      <Fragment key={i}>
                        <button
                          className="press rowIn mono"
                          onClick={s.go}
                          aria-label={s.aria}
                          style={{
                            animationDelay: s.d,
                            height: '42px',
                            padding: '0 16px',
                            borderRadius: '999px',
                            border: `1.5px solid ${v.t.chipLine}`,
                            background: v.t.surf,
                            boxShadow: v.t.shadow,
                            color: v.t.ink,
                            fontSize: '15px',
                            letterSpacing: '.5px',
                          }}
                        >
                          {s.base}
                          <span style={{ color: v.t.green }}>{s.ch}</span>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </>
            )}
            <div
              style={{
                marginTop: '16px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '14px',
                borderRadius: '18px',
                background: v.t.surf,
                boxShadow: v.t.shadow,
              }}
            >
              <span
                style={{
                  flex: 'none',
                  width: '30px',
                  height: '30px',
                  borderRadius: '9px',
                  background: v.t.action,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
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
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"></path>
                  <path d="M8.5 12.5l2.3 2.3 4.7-4.8"></path>
                </svg>
              </span>
              <span style={{ flex: '1', fontSize: '13px', lineHeight: '1.5', color: v.t.ink2 }}>
                <b style={{ color: v.t.ink }}>{'The last character is added automatically.'}</b>
                {' It catches mistakes if someone types your name wrong.'}
              </span>
            </div>
          </div>
          <div
            style={{
              flex: 'none',
              padding: '10px 16px 26px',
              borderTop: `1px solid ${v.t.sep}`,
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            {v.tip.on && (
              <>
                <span
                  className="rise"
                  role="status"
                  style={{
                    alignSelf: 'center',
                    padding: '8px 14px',
                    borderRadius: '12px',
                    background: v.t.surf2,
                    fontSize: '13px',
                    fontWeight: '700',
                    color: v.t.ink2,
                  }}
                >
                  {v.tip.label}
                </span>
              </>
            )}
            {v.cta.why && (
              <>
                <span style={{ alignSelf: 'center', fontSize: '12.5px', fontWeight: '600', color: v.cta.whyC }}>
                  {v.cta.whyText}
                </span>
              </>
            )}
            <button
              className={`press ${v.cta.cls}`}
              onClick={v.claim}
              aria-disabled={v.cta.dis}
              style={{
                height: '56px',
                borderRadius: '999px',
                border: '0',
                background: v.cta.bg,
                color: v.cta.fg,
                font: 'inherit',
                fontSize: '16px',
                fontWeight: '800',
              }}
            >
              {'Claim this name'}
            </button>
          </div>
        </div>
      </>
    );
  }
}

export default Handle;
