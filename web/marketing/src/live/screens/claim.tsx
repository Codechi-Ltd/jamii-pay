// @ts-nocheck
// Generated from the Claim board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.sys{font-family:'Plus Jakarta Sans Variable',sans-serif}
.mono{font-family:'JetBrains Mono',monospace;font-weight:700}
.scr>*{flex-shrink:0}
.num{font-variant-numeric:tabular-nums}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1),background-color .3s,color .3s,opacity .3s;cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.96);transition-duration:.08s}
.fieldBox{display:flex;align-items:center;gap:12px;padding:0 14px;height:60px;border-radius:18px;box-sizing:border-box;transition:border-color .25s,box-shadow .25s}
.inp{flex:1;min-width:0;border:0;outline:none;background:transparent;font:700 17px 'JetBrains Mono',monospace;letter-spacing:.5px}
.ticket{position:relative;border-radius:22px}
.notch{position:absolute;top:var(--ny);width:22px;height:22px;margin-top:-11px;border-radius:999px}
.chipRow{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:0 14px}
.chipRow::-webkit-scrollbar{display:none}
.chipRow button{flex:none;height:30px;padding:0 12px;border-radius:999px;border:0;font:inherit;font-size:12px;font-weight:700;cursor:pointer;transition:transform .45s cubic-bezier(.34,1.56,.64,1),background-color .2s,color .2s}
.chipRow button:active{transform:scale(.92);transition-duration:.06s}
.in{animation:in .5s cubic-bezier(.2,.8,.2,1) both}
@keyframes in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.fade{animation:fade .3s ease both}
@keyframes fade{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}
.ok{animation:ok .45s cubic-bezier(.34,1.56,.64,1) both}
@keyframes ok{from{transform:scale(0)}to{transform:none}}
.shake{animation:shake .5s cubic-bezier(.36,.07,.19,.97) both}
.shake2{animation:shake2 .5s cubic-bezier(.36,.07,.19,.97) both}
@keyframes shake2{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}
@keyframes shake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}
.spin{width:20px;height:20px;box-sizing:border-box;border-radius:999px;border:2.5px solid currentColor;border-right-color:transparent;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.sk{border-radius:10px;background-size:200% 100%;animation:sk 1.3s ease-in-out infinite}
@keyframes sk{from{background-position:100% 0}to{background-position:-100% 0}}
.badge{animation:badge .7s cubic-bezier(.34,1.56,.64,1) both}
@keyframes badge{from{transform:scale(.3) rotate(-25deg);opacity:0}to{transform:none;opacity:1}}
.ring{position:absolute;inset:0;border-radius:999px;border:2px solid currentColor;animation:ring 1.8s ease-out infinite}
@keyframes ring{from{transform:scale(1);opacity:.6}to{transform:scale(1.9);opacity:0}}
.amtIn{animation:amtIn .7s cubic-bezier(.34,1.4,.64,1) .1s both}
@keyframes amtIn{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.in,.fade,.ok,.shake,.shake2,.badge,.amtIn{animation:none}.ring{display:none}.sk{animation:none}.press,.chipRow button{transition:none}}`;

class Claim extends Board {
  componentDidMount() {
    this.load('ready');
  }
  componentWillUnmount() {
    clearTimeout(this.t1);
    clearTimeout(this.t2);
    clearTimeout(this.t3);
    clearInterval(this.iv);
  }
  load(target) {
    clearTimeout(this.t1);
    clearTimeout(this.t2);
    clearInterval(this.iv);
    try {
      const el = this.root.getElementById('ph');
      if (el) el.value = '';
    } catch (e) {}
    this.setState({ s: 'loading', target, num: '', busy: false, bad: false, tried: false, sec: 0, toast: false });
    this.t1 = setTimeout(() => this.setState({ s: target }), 900);
  }
  renderVals() {
    const st = this.state || {};
    const light = (this.props.theme ?? 'dark') === 'light';
    const t = light
      ? {
          bg: '#F4F5F7',
          chrome: '#FFFFFF',
          urlBg: '#ECEEF2',
          surf: '#FFFFFF',
          surf2: '#ECEEF2',
          ink: '#0B0B0F',
          ink2: '#4B4F5C',
          ink3: '#626775',
          line2: '#D5D8E0',
          dash: '#DDE0E7',
          blue: '#1F5BD8',
          action: '#1F5BD8',
          greenBtn: '#1E9E4F',
          onGreen: '#FFFFFF',
          green: '#12803F',
          coral: '#D93A35',
          claimBg: '#12803F',
          claimFg: '#FFFFFF',
          okGlow: '0 0 0 4px rgba(18,128,63,.1)',
          focus: '0 0 0 4px rgba(31,91,216,.12)',
          badGlow: '0 0 0 4px rgba(217,58,53,.1)',
          sep: 'rgba(11,22,48,.07)',
          shadow: '0 1px 2px rgba(11,22,48,.06), 0 10px 30px rgba(11,22,48,.07)',
          sk: 'linear-gradient(90deg,#E6E8EE 25%,#F1F2F5 50%,#E6E8EE 75%)',
          amberBg: 'rgba(176,112,0,.1)',
          amber: '#9A6200',
          coralBg: 'rgba(217,58,53,.1)',
          greyBg: '#ECEEF2',
        }
      : {
          bg: '#000000',
          chrome: '#0D0D0F',
          urlBg: '#1C1C20',
          surf: '#121214',
          surf2: '#1C1C20',
          ink: '#F5F5F7',
          ink2: '#A9A9B4',
          ink3: '#8B8B96',
          line2: '#3C3C44',
          dash: '#2A2A30',
          blue: '#7FA6FF',
          action: '#2F6BFF',
          greenBtn: '#36C26A',
          onGreen: '#04210F',
          green: '#5FDB8E',
          coral: '#F0524D',
          claimBg: '#5FDB8E',
          claimFg: '#04210F',
          okGlow: '0 0 0 4px rgba(95,219,142,.12)',
          focus: '0 0 0 4px rgba(47,107,255,.18)',
          badGlow: '0 0 0 4px rgba(240,82,77,.14)',
          sep: 'rgba(255,255,255,.07)',
          shadow: 'none',
          sk: 'linear-gradient(90deg,#141417 25%,#1E1E23 50%,#141417 75%)',
          amberBg: 'rgba(255,194,63,.12)',
          amber: '#FFC23F',
          coralBg: 'rgba(240,82,77,.14)',
          greyBg: '#1C1C20',
        };
    const buzz = p => {};
    const s = st.s || 'loading';
    const target = st.target || 'ready';
    const numRaw = st.num || '';
    const digits = numRaw.replace(/\D/g, '');
    const local = digits.startsWith('254') ? digits.slice(3) : digits.startsWith('0') ? digits.slice(1) : digits;
    const valid = local.length === 9 && /^[17]\d{8}$/.test(local);
    const numFmt = valid ? '+254 ' + local.slice(0, 3) + ' ' + local.slice(3, 6) + ' ' + local.slice(6) : numRaw.trim();
    const hoursLeft = 61;
    const ICON = {
      clock: 'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2.5 2M9 2h6',
      used: 'M9 12.5l2 2 4-4.5M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z',
      broken:
        'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1M4 4l16 16',
      off: 'M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0M12 19h.01',
      warn: 'M12 9v4M12 17h.01M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
      link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    };
    const MSGS = {
      expired: {
        title: 'This link expired',
        body: 'Claim links last 72 hours, then the money returns to the sender. Ask them to send it again.',
        icon: ICON.clock,
        tileBg: t.amberBg,
        tileFg: t.amber,
      },
      used: {
        title: 'Already claimed',
        body: "This link has already been used. If that wasn't you, contact the person who sent it or",
        icon: ICON.used,
        tileBg: t.greyBg,
        tileFg: t.ink2,
        support: true,
      },
      invalid: {
        title: "This claim link isn't valid",
        body: 'It may have expired or been cancelled. Ask the sender to check, or',
        icon: ICON.broken,
        tileBg: t.greyBg,
        tileFg: t.ink2,
        support: true,
      },
      offline: {
        title: "You're offline or our server hiccuped",
        body: 'Check your connection and try again.',
        icon: ICON.off,
        tileBg: t.greyBg,
        tileFg: t.ink2,
        retry: true,
      },
      nocode: {
        title: 'Missing claim code',
        body: 'Check the link you were sent — it should look like',
        icon: ICON.link,
        tileBg: t.greyBg,
        tileFg: t.ink2,
        code: true,
        support: true,
      },
      error: {
        title: 'Something went wrong',
        body: 'Please try again in a moment.',
        icon: ICON.warn,
        tileBg: t.coralBg,
        tileFg: t.coral,
        retry: true,
      },
    };
    const m = MSGS[s];
    const sec = st.sec || 0;
    const claim = () => {
      if (st.busy) return;
      if (!valid) {
        buzz([20, 60, 20]);
        this.setState({ bad: true, tried: true, shakeN: (st.shakeN || 0) + 1 });
        try {
          const el = this.root.getElementById('ph');
          if (el) el.focus();
        } catch (e) {}
        return;
      }
      buzz(10);
      this.setState({ busy: true });
      this.t2 = setTimeout(() => {
        if (target === 'fail') {
          buzz([20, 60, 20]);
          this.setState({ busy: false, s: 'error' });
          return;
        }
        buzz([10, 40, 18]);
        this.setState({ busy: false, s: 'done', sec: 0 });
        clearInterval(this.iv);
        this.iv = setInterval(() => {
          const n = ((this.state && this.state.sec) || 0) + 1;
          this.setState({ sec: n });
          if (n >= 15) clearInterval(this.iv);
        }, 1000);
      }, 1400);
    };
    const DEMOS = [
      ['ready', 'Ready'],
      ['fail', 'Claim fails'],
      ['expired', 'Expired'],
      ['used', 'Already claimed'],
      ['invalid', 'Bad link'],
      ['offline', 'Offline'],
      ['nocode', 'No code'],
    ];
    return {
      t,
      urlPath: target === 'nocode' ? '/' : '/k4m2',
      is: { loading: s === 'loading', ready: s === 'ready' || s === 'fail', done: s === 'done' },
      expiresTxt: 'Expires in ~' + hoursLeft + 'h',
      leftPct: Math.round((hoursLeft / 72) * 100) + '%',
      fieldCls: st.bad ? (st.shakeN % 2 ? 'shake' : 'shake2') : '',
      onNum: e => {
        const v = e && e.target ? e.target.value : '';
        if (v !== st.num) this.setState({ num: v, bad: false });
      },
      num: {
        valid,
        line: valid ? '#36C26A' : st.bad ? t.coral : numRaw ? t.action : t.line2,
        glow: valid ? t.okGlow : st.bad ? t.badGlow : numRaw ? t.focus : 'none',
        hint: valid
          ? '✓ ' + numFmt + " · we'll send the prompt here"
          : (st.tried && numRaw.length > 0) || st.bad
            ? 'Enter a full M-Pesa number (+254 7xx xxx xxx).'
            : "We'll send an M-Pesa prompt to this number.",
        hintC: valid ? t.green : st.bad ? t.coral : t.ink3,
        hintW: valid || st.bad ? '700' : '500',
      },
      claim,
      busy: !!st.busy,
      busyAria: st.busy ? 'true' : 'false',
      btnLabel: st.busy ? 'Claiming…' : 'Claim now',
      btnOp: st.busy ? '.75' : '1',
      numFmt,
      steps: [
        { label: 'Claim received', meta: '', done: true, live: false },
        {
          label: 'Approve the M-Pesa prompt',
          meta: sec >= 15 ? 'any moment' : '~' + (15 - sec) + 's',
          done: false,
          live: true,
        },
        { label: 'Money lands in M-Pesa', meta: '', done: false, live: false },
      ].map((x, i) =>
        Object.assign(x, {
          sep: i === 0 ? '1px solid transparent' : '1px solid ' + t.sep,
          bg: x.done ? '#36C26A' : 'transparent',
          line: x.done ? '#36C26A' : x.live ? t.green : t.line2,
          ringC: t.green,
          c: x.done || x.live ? t.ink : t.ink3,
          w: x.live ? '700' : '600',
        }),
      ),
      helpW: sec >= 15 ? '800' : '700',
      help: e => {
        if (e && e.preventDefault) e.preventDefault();
        clearTimeout(this.t3);
        this.setState({ toast: true });
        this.t3 = setTimeout(() => this.setState({ toast: false }), 2200);
      },
      toast: { on: !!st.toast },
      msg: m
        ? Object.assign({ on: true, code: false, support: false, retry: false }, m)
        : {
            on: false,
            code: false,
            support: false,
            retry: false,
            title: '',
            body: '',
            icon: '',
            tileBg: '',
            tileFg: '',
          },
      retry: () => {
        buzz(8);
        this.load('ready');
      },
      demos: DEMOS.map(([id, label]) => {
        const on = target === id;
        return {
          label,
          on: on ? 'true' : 'false',
          bg: on ? t.ink : t.surf2,
          fg: on ? t.bg : t.ink2,
          go: () => {
            buzz(6);
            this.load(id);
          },
        };
      }),
    };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <div
          className="sys"
          style={{
            position: 'relative',
            width: '390px',
            height: '844px',
            boxSizing: 'border-box',
            background: v.t.bg,
            color: v.t.ink,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              flex: 'none',
              padding: '8px 12px 8px',
              background: v.t.chrome,
              borderBottom: `1px solid ${v.t.sep}`,
            }}
          >
            {' '}
            <div
              style={{
                height: '36px',
                borderRadius: '12px',
                background: v.t.urlBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                fontSize: '14px',
                color: v.t.ink2,
              }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                <path d="M8 11V8a4 4 0 0 1 8 0v3"></path>
              </svg>
              <span>
                {'claim.jamiipay.com'}
                <span style={{ color: v.t.ink3 }}>{v.urlPath}</span>
              </span>
            </div>{' '}
          </div>
          <div
            className="scr"
            style={{
              flex: '1',
              minHeight: '0',
              overflow: 'auto',
              padding: '18px 18px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <img src="/logo-128.png" alt="" style={{ width: '30px', height: '30px', borderRadius: '9px' }} />
              <b style={{ fontSize: '17px', fontWeight: '800', letterSpacing: '-.4px' }}>{'JamiiPay'}</b>
            </div>
            {v.is.loading && (
              <>
                <div
                  role="status"
                  aria-label="Loading your payment…"
                  style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '6px' }}
                >
                  <div className="sk" style={{ height: '230px', borderRadius: '22px', backgroundImage: v.t.sk }}></div>
                  <div className="sk" style={{ height: '16px', width: '60%', backgroundImage: v.t.sk }}></div>
                  <div className="sk" style={{ height: '58px', borderRadius: '16px', backgroundImage: v.t.sk }}></div>
                  <span style={{ alignSelf: 'center', fontSize: '14px', color: v.t.ink3 }}>
                    {'Loading your payment…'}
                  </span>
                </div>
              </>
            )}
            {v.is.ready && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <section
                    className="ticket in"
                    style={{ background: v.t.surf, boxShadow: v.t.shadow, '--ny': '152px' }}
                  >
                    {' '}
                    <span className="notch" style={{ left: '-11px', background: v.t.bg }}></span>
                    <span className="notch" style={{ right: '-11px', background: v.t.bg }}></span>{' '}
                    <div
                      style={{
                        height: '152px',
                        boxSizing: 'border-box',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px',
                      }}
                    >
                      <span style={{ fontSize: '14px', fontWeight: '600', color: v.t.ink2 }}>{"You've got"}</span>
                      <div className="amtIn num" style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                        <b style={{ fontSize: '54px', fontWeight: '800', letterSpacing: '-2.2px', lineHeight: '1' }}>
                          {'$25.00'}
                        </b>
                        <span style={{ fontSize: '15px', fontWeight: '700', color: v.t.ink3 }}>{'USD'}</span>
                      </div>
                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          marginTop: '8px',
                          fontSize: '14px',
                          color: v.t.ink2,
                        }}
                      >
                        {'From '}
                        <span
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '3px 10px 3px 3px',
                            borderRadius: '999px',
                            background: v.t.surf2,
                          }}
                        >
                          <span
                            style={{
                              width: '22px',
                              height: '22px',
                              borderRadius: '999px',
                              background: '#8E6CF0',
                              color: '#fff',
                              fontSize: '11px',
                              fontWeight: '800',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {'A'}
                          </span>
                          <span className="mono" style={{ fontSize: '13.5px', color: v.t.ink }}>
                            {'amina'}
                            <span style={{ color: v.t.green }}>{'7'}</span>
                          </span>
                        </span>
                      </span>
                    </div>{' '}
                    <div style={{ margin: '0 18px', borderTop: `2px dashed ${v.t.dash}` }}></div>{' '}
                    <div style={{ padding: '14px 18px 16px', display: 'flex', flexDirection: 'column', gap: '9px' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '13px',
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: v.t.ink2 }}>
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            aria-hidden="true"
                          >
                            <circle cx="12" cy="13" r="8"></circle>
                            <path d="M12 9v4l2.5 2M9 2h6"></path>
                          </svg>
                          {v.expiresTxt}
                        </span>
                        <span className="num" style={{ fontWeight: '700', color: v.t.ink3 }}>
                          {'of 72h'}
                        </span>
                      </div>
                      <div style={{ height: '6px', borderRadius: '999px', background: v.t.surf2, overflow: 'hidden' }}>
                        <div
                          style={{ height: '100%', width: v.leftPct, borderRadius: '999px', background: v.t.green }}
                        ></div>
                      </div>
                      <span style={{ fontSize: '12.5px', color: v.t.ink3 }}>{'Then it returns to the sender.'}</span>
                    </div>{' '}
                  </section>
                  <p style={{ margin: '0 2px', fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}>
                    {'Enter your M-Pesa number to claim it — no app install needed.'}
                  </p>
                  <div className={v.fieldCls} style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                    <label
                      htmlFor="ph"
                      style={{ margin: '0 4px', fontSize: '13px', fontWeight: '600', color: v.t.ink3 }}
                    >
                      {'M-Pesa number'}
                    </label>
                    <div
                      className="fieldBox"
                      style={{ background: v.t.surf, border: `2px solid ${v.num.line}`, boxShadow: v.num.glow }}
                    >
                      {' '}
                      <span
                        style={{
                          flex: 'none',
                          width: '32px',
                          height: '32px',
                          borderRadius: '10px',
                          background: '#36C26A',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2"></path>
                        </svg>
                      </span>{' '}
                      <input
                        id="ph"
                        className="inp"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+254 7xx xxx xxx"
                        onInput={v.onNum}
                        style={{ color: v.t.ink }}
                      />{' '}
                      {v.num.valid && (
                        <>
                          <span
                            className="ok"
                            style={{
                              flex: 'none',
                              width: '24px',
                              height: '24px',
                              borderRadius: '999px',
                              background: '#36C26A',
                              color: '#fff',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                            </svg>
                          </span>
                        </>
                      )}{' '}
                    </div>
                    <span
                      role="status"
                      aria-live="polite"
                      style={{ margin: '0 2px', fontSize: '13px', fontWeight: v.num.hintW, color: v.num.hintC }}
                    >
                      {v.num.hint}
                    </span>
                  </div>
                  <button
                    className="press"
                    onClick={v.claim}
                    aria-busy={v.busyAria}
                    style={{
                      height: '56px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.t.greenBtn,
                      color: v.t.onGreen,
                      font: 'inherit',
                      fontSize: '16px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      opacity: v.btnOp,
                    }}
                  >
                    {v.busy && (
                      <>
                        <span className="spin"></span>
                      </>
                    )}
                    {v.btnLabel}
                  </button>
                  <span
                    style={{
                      alignSelf: 'center',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '13px',
                      color: v.t.ink3,
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"></path>
                    </svg>
                    {'No app, no password. Free to claim.'}
                  </span>
                </div>
              </>
            )}
            {v.is.done && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', paddingTop: '12px' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '12px',
                      textAlign: 'center',
                    }}
                  >
                    <span
                      className="badge"
                      style={{
                        width: '84px',
                        height: '84px',
                        borderRadius: '999px',
                        background: '#36C26A',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 10px 30px rgba(54,194,106,.35)',
                      }}
                    >
                      <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                      </svg>
                    </span>
                    <h1 style={{ margin: '6px 0 0', fontSize: '28px', fontWeight: '800', letterSpacing: '-.6px' }}>
                      {'Claim received'}
                    </h1>
                    <p style={{ margin: '0', maxWidth: '310px', fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}>
                      {'Approve the M-Pesa prompt on '}
                      <span className="mono" style={{ color: v.t.ink, whiteSpace: 'nowrap' }}>
                        {v.numFmt}
                      </span>
                      {' to finish. It usually arrives in ~15 seconds.'}
                    </p>
                  </div>
                  <section
                    className="in"
                    style={{
                      animationDelay: '120ms',
                      borderRadius: '20px',
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      padding: '6px 16px',
                    }}
                  >
                    {' '}
                    {v.steps.map((s, i) => (
                      <Fragment key={i}>
                        {' '}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 0',
                            borderTop: s.sep,
                          }}
                        >
                          <span
                            style={{
                              position: 'relative',
                              flex: 'none',
                              width: '26px',
                              height: '26px',
                              color: s.ringC,
                            }}
                          >
                            {s.live && (
                              <>
                                <span className="ring"></span>
                              </>
                            )}
                            <span
                              style={{
                                position: 'absolute',
                                inset: '0',
                                borderRadius: '999px',
                                background: s.bg,
                                border: `2px solid ${s.line}`,
                                color: '#fff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxSizing: 'border-box',
                              }}
                            >
                              {s.done && (
                                <>
                                  <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                  >
                                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                                  </svg>
                                </>
                              )}
                            </span>
                          </span>
                          <span style={{ flex: '1', fontSize: '14.5px', fontWeight: s.w, color: s.c }}>{s.label}</span>
                          <span className="num" style={{ fontSize: '12.5px', fontWeight: '700', color: v.t.ink3 }}>
                            {s.meta}
                          </span>
                        </div>{' '}
                      </Fragment>
                    ))}{' '}
                  </section>
                  <span style={{ alignSelf: 'center', fontSize: '13.5px', color: v.t.ink3 }}>
                    {'Nothing arrived? '}
                    <a
                      href="#"
                      onClick={v.help}
                      style={{ color: v.t.blue, fontWeight: v.helpW, textDecoration: 'none' }}
                    >
                      {'Get help'}
                    </a>
                  </span>
                </div>
              </>
            )}
            {v.msg.on && (
              <>
                <div
                  className="in"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '34px 8px 0',
                    textAlign: 'center',
                  }}
                >
                  <span
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: '22px',
                      background: v.msg.tileBg,
                      color: v.msg.tileFg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg
                      width="34"
                      height="34"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={v.msg.icon}></path>
                    </svg>
                  </span>
                  <h1 style={{ margin: '8px 0 0', fontSize: '24px', fontWeight: '800', letterSpacing: '-.5px' }}>
                    {v.msg.title}
                  </h1>
                  <p style={{ margin: '0', maxWidth: '320px', fontSize: '15px', lineHeight: '1.55', color: v.t.ink2 }}>
                    {v.msg.body}
                    {v.msg.code && (
                      <>
                        {' '}
                        <b className="mono" style={{ color: v.t.ink }}>
                          {'jamiipay.com/c/abc123'}
                        </b>
                        {'. Ask the sender to resend it, or'}
                      </>
                    )}
                    {v.msg.support && (
                      <>
                        {' '}
                        <a
                          href="#"
                          onClick={v.help}
                          style={{ color: v.t.blue, fontWeight: '700', textDecoration: 'none' }}
                        >
                          {'contact support'}
                        </a>
                        {'.'}
                      </>
                    )}
                  </p>
                  {v.msg.retry && (
                    <>
                      <button
                        className="press"
                        onClick={v.retry}
                        style={{
                          marginTop: '10px',
                          width: '100%',
                          height: '56px',
                          borderRadius: '999px',
                          border: `1.5px solid ${v.t.line2}`,
                          background: v.t.surf,
                          color: v.t.ink,
                          font: 'inherit',
                          fontSize: '16px',
                          fontWeight: '700',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                        }}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"></path>
                        </svg>
                        {'Retry'}
                      </button>
                    </>
                  )}
                </div>
              </>
            )}
            {v.toast.on && (
              <>
                <span
                  className="fade"
                  role="status"
                  style={{
                    alignSelf: 'center',
                    padding: '8px 14px',
                    borderRadius: '999px',
                    background: v.t.surf2,
                    fontSize: '13px',
                    fontWeight: '600',
                    color: v.t.ink2,
                  }}
                >
                  {'Support link opens jamiipay.com/support'}
                </span>
              </>
            )}
          </div>
        </div>
      </>
    );
  }
}

export default Claim;
