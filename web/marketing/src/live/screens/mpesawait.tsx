// @ts-nocheck
// Generated from the MpesaWait board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.num{font-variant-numeric:tabular-nums}
.mono{font-family:'JetBrains Mono',monospace;font-weight:700}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1),background-color .25s,color .25s,opacity .25s,border-color .25s;cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.96);transition-duration:.07s}
.ring{position:absolute;left:50%;top:50%;width:150px;height:150px;margin:-75px 0 0 -75px;box-sizing:border-box;border-radius:999px;border:2px solid currentColor;opacity:0;animation:ring 2.7s cubic-bezier(.2,.6,.35,1) infinite}
@keyframes ring{0%{opacity:.55;transform:scale(.55)}100%{opacity:0;transform:scale(1.45)}}
.sheetUp{animation:sheetUp .55s cubic-bezier(.34,1.4,.64,1) both}
@keyframes sheetUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
.typ{width:9px;height:9px;border-radius:3px;box-sizing:border-box;animation:typ 3.2s steps(1) infinite}
@keyframes typ{0%{background:transparent}50%,92%{background:currentColor}}
.ok{animation:okIn .45s cubic-bezier(.34,1.56,.64,1) both}
@keyframes okIn{from{transform:scale(0)}to{transform:none}}
.spinS{width:16px;height:16px;box-sizing:border-box;border-radius:999px;border:2.5px solid currentColor;border-right-color:transparent;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.pgF{animation:pgF .42s cubic-bezier(.2,.8,.2,1) both}
@keyframes pgF{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:none}}
.banIn{animation:banIn .45s cubic-bezier(.34,1.3,.64,1) both}
@keyframes banIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.dim{animation:fade .2s ease both}
@keyframes fade{from{opacity:0}to{opacity:1}}
.alert{animation:alertIn .35s cubic-bezier(.34,1.4,.64,1) both}
@keyframes alertIn{from{opacity:0;transform:scale(1.12)}to{opacity:1;transform:none}}
.badge{animation:badge .8s cubic-bezier(.34,1.56,.64,1) .1s both}
@keyframes badge{from{transform:scale(.3) rotate(-20deg);opacity:0}to{transform:none;opacity:1}}
.rise{animation:rise .5s cubic-bezier(.2,.8,.2,1) both}
@keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.plus{animation:plus .7s .55s cubic-bezier(.34,1.56,.64,1) both}
@keyframes plus{from{opacity:0;transform:translateY(10px) scale(.7)}to{opacity:1;transform:none}}
.bar{transition:width .9s linear}
.conf{position:absolute;top:-12px;width:8px;height:14px;border-radius:2px;opacity:0;animation:conf 2.4s cubic-bezier(.25,.6,.4,1) both}
@keyframes conf{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--dx),620px) rotate(var(--r))}}
@media (prefers-reduced-motion:reduce){.ring{display:none}.typ,.sheetUp,.ok,.pgF,.banIn,.dim,.alert,.badge,.rise,.plus{animation:none}.conf{display:none}.press,.bar{transition:none}}`;

class MpesaWait extends Board {
  componentDidMount() {
    this.go('approve');
  }
  componentWillUnmount() {
    this.clearAll();
    clearTimeout(this.tTip);
  }
  clearAll() {
    (this.tp || []).forEach(clearTimeout);
    this.tp = [];
    clearTimeout(this.tT);
  }
  later(ms, fn) {
    this.tp = (this.tp || []).concat([setTimeout(fn, ms)]);
  }
  buzz(p) {}
  showTip(label) {
    clearTimeout(this.tTip);
    this.setState({ tip: label });
    this.tTip = setTimeout(() => this.setState({ tip: '' }), 1800);
  }
  // Mirrors the app: checks every few seconds, gives up after 2 minutes.
  tick(step) {
    clearTimeout(this.tT);
    this.tT = setTimeout(() => {
      const st = this.state || {};
      if (st.s !== 'wait' || st.timedOut || st.row !== 1) return;
      const el = Math.min(120, (st.el || 0) + step);
      if (el >= 120) {
        this.clearAll();
        this.buzz([12, 50, 12]);
        this.setState({ el, timedOut: true, trouble: false });
        return;
      }
      this.setState({ el });
      this.tick(step);
    }, 1000);
  }
  win() {
    this.clearAll();
    this.buzz(6);
    this.setState({ row: 2, trouble: false });
    this.later(900, () => {
      this.buzz([10, 40, 18]);
      this.setState({ s: 'ok', leave: false });
    });
  }
  lose(desc) {
    this.clearAll();
    this.buzz([20, 60, 20]);
    this.setState({ s: 'fail', leave: false, desc });
  }
  go(mode) {
    this.clearAll();
    this.setState({ s: 'wait', mode, row: 0, el: 0, trouble: false, timedOut: false, leave: false, tip: '', desc: '' });
    this.later(1300, () => {
      this.buzz(6);
      this.setState({ row: 1 });
      this.tick(mode === 'noanswer' ? 10 : 1);
      if (mode === 'approve') this.later(7000, () => this.win());
      if (mode === 'cancel') this.later(5500, () => this.lose('Request cancelled by user'));
      if (mode === 'conn') {
        this.later(3500, () => {
          this.buzz(4);
          this.setState({ trouble: true });
        });
        this.later(10000, () => this.win());
      }
    });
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
          coralBg: 'rgba(217,58,53,.09)',
          sep: 'rgba(11,22,48,.08)',
          scrim: 'rgba(11,11,15,.35)',
          alertBg: '#FFFFFF',
          phoneLine: '#0B0B0F',
          phoneBg: '#ECEEF2',
          sheetBg: '#FFFFFF',
          phoneShadow: '0 14px 34px rgba(11,22,48,.14)',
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
          coralBg: 'rgba(240,82,77,.14)',
          sep: 'rgba(255,255,255,.07)',
          scrim: 'rgba(0,0,0,.6)',
          alertBg: '#1C1C20',
          phoneLine: '#3C3C44',
          phoneBg: '#0B0B0F',
          sheetBg: '#1C1C20',
          phoneShadow: '0 14px 34px rgba(0,0,0,.6)',
          shadow: 'none',
        };
    const s = st.s || 'wait';
    const row = st.row || 0;
    const el = st.el || 0;
    const left = Math.max(0, 120 - el);
    const mode = st.mode || 'approve';
    const MODES = ['approve', 'cancel', 'noanswer', 'conn'];
    const ML = {
      approve: 'Demo: they approve',
      cancel: 'Demo: they cancel',
      noanswer: 'Demo: no answer',
      conn: 'Demo: weak signal',
    };
    const CONF = ['#FFC23F', '#2F6BFF', '#36C26A', '#FF5F3A', '#8E6CF0'];
    const stopped = !!st.timedOut;
    const ROWS = [
      ['Sending the prompt', row === 0 ? 'To 0712 345 678 · needs internet' : 'Sent to 0712 345 678'],
      [
        'Waiting for their M-Pesa PIN',
        stopped ? 'No answer yet' : st.trouble ? 'Checking with M-Pesa…' : 'Usually under a minute',
      ],
      ['Adding it to your wallet', 'Happens on its own'],
    ];
    const FRIENDLY = {
      'Request cancelled by user': 'They cancelled the M-Pesa prompt on their phone.',
    };
    const desc = st.desc || '';
    return {
      t,
      is: { wait: s === 'wait', ok: s === 'ok', fail: s === 'fail' },
      demo: {
        on: mode !== 'approve' ? 'true' : 'false',
        label: ML[mode],
        bg: mode === 'approve' ? t.surf2 : t.coralBg,
        fg: mode === 'approve' ? t.ink3 : t.coral,
        go: () => {
          this.buzz(5);
          this.go(MODES[(MODES.indexOf(mode) + 1) % MODES.length]);
        },
      },
      back: () => {
        this.buzz(6);
        if (row === 1 && !stopped) {
          this.setState({ leave: true });
          return;
        }
        this.showTip('Back to Prompt their phone →');
      },
      stay: () => {
        this.buzz(4);
        this.setState({ leave: false });
      },
      goBack: () => {
        this.buzz(6);
        this.setState({ leave: false });
        this.showTip('Back to Prompt their phone →');
      },
      hero: {
        rings: row >= 1 && !stopped,
        sending: row === 0,
        sheet: row >= 1,
        op: stopped ? '.5' : '1',
        d0: '0s',
        d1: '.45s',
        d2: '.9s',
        d3: '1.35s',
      },
      rows: ROWS.map(([label, sub], i) => {
        const idle = stopped && i === 1;
        return { label, sub, run: !idle && i === row, ok: i < row, wait: i > row, idle, op: i <= row ? '1' : '.45' };
      }),
      foot: {
        timer: row === 1 && !stopped && !st.trouble,
        timerL: 'Checks automatically',
        left: Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') + ' left',
        pct: Math.round((left / 120) * 100) + '%',
        trouble: row === 1 && !!st.trouble && !stopped,
        timedOut: stopped,
      },
      checkAgain: () => {
        // Like the app's retry: restarts checking (it does not send a new prompt).
        this.buzz(8);
        this.clearAll();
        this.setState({ timedOut: false, el: 0, row: 1, trouble: false });
        this.tick(1);
        this.later(4000, () => this.win());
      },
      leave: !!st.leave,
      tip: { on: !!st.tip, label: st.tip || '' },
      okRows: [
        { k: 'From', v: '0712 345 678' },
        { k: 'Amount', v: 'KSh 1,293 · $10.00' },
        { k: 'Rate', v: '129.25 KES/$' },
      ],
      confetti:
        s === 'ok'
          ? Array.from({ length: 26 }, (_, i) => ({
              x: ((i * 37) % 100) + '%',
              c: CONF[i % CONF.length],
              d: (i % 9) * 70 + 'ms',
              dx: ((i * 53) % 120) - 60 + 'px',
              r: ((i * 97) % 720) - 360 + 'deg',
            }))
          : [],
      failText: FRIENDLY[desc] || 'They may have cancelled or the request timed out.',
      failDesc: desc || 'No reason given',
      done: () => {
        this.buzz(6);
        this.showTip('Back to Home →');
      },
      toActivity: () => {
        this.buzz(6);
        this.showTip('Opens Activity →');
      },
      tryAgain: () => {
        this.buzz(8);
        this.go('approve');
      },
      restart: () => {
        this.buzz(6);
        this.go('approve');
      },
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
          {v.is.wait && (
            <>
              <div style={{ flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}>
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
                    aria-label="Back to Prompt their phone"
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
                    {'Prompt their phone'}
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
                    padding: '0 16px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <h1
                    style={{
                      margin: '0 4px',
                      fontSize: '30px',
                      fontWeight: '800',
                      letterSpacing: '-.8px',
                      lineHeight: '1.12',
                    }}
                  >
                    {'Waiting for approval'}
                  </h1>
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'relative',
                      alignSelf: 'center',
                      marginTop: '10px',
                      width: '220px',
                      height: '172px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: v.t.greenBtn,
                    }}
                  >
                    {v.hero.rings && (
                      <>
                        <span className="ring"></span>
                        <span className="ring" style={{ animationDelay: '.9s' }}></span>
                        <span className="ring" style={{ animationDelay: '1.8s' }}></span>
                      </>
                    )}
                    <div
                      style={{
                        position: 'relative',
                        width: '104px',
                        height: '164px',
                        boxSizing: 'border-box',
                        borderRadius: '24px',
                        border: `3px solid ${v.t.phoneLine}`,
                        background: v.t.phoneBg,
                        boxShadow: v.t.phoneShadow,
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        padding: '8px',
                        opacity: v.hero.op,
                        transition: 'opacity .4s',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          top: '7px',
                          left: '50%',
                          width: '32px',
                          height: '9px',
                          marginLeft: '-16px',
                          borderRadius: '999px',
                          background: v.t.phoneLine,
                        }}
                      ></span>
                      {v.hero.sending && (
                        <>
                          <span style={{ alignSelf: 'center', marginBottom: '52px', color: v.t.ink3 }}>
                            <span className="spinS" style={{ display: 'block', width: '20px', height: '20px' }}></span>
                          </span>
                        </>
                      )}
                      {v.hero.sheet && (
                        <>
                          <div
                            className="sheetUp"
                            style={{
                              borderRadius: '12px',
                              background: v.t.sheetBg,
                              padding: '9px 8px 8px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '5px',
                              color: v.t.ink,
                            }}
                          >
                            <span style={{ fontSize: '8.5px', lineHeight: '1.3', fontWeight: '600', color: v.t.ink2 }}>
                              {'Pay '}
                              <b className="num" style={{ color: v.t.ink }}>
                                {'KSh 1,293'}
                              </b>
                              {' to JAMIIPAY?'}
                            </span>
                            <span style={{ fontSize: '8px', fontWeight: '700', color: v.t.ink3 }}>{'Enter PIN'}</span>
                            <span style={{ display: 'flex', gap: '4px', color: v.t.ink }}>
                              <i
                                className="typ"
                                style={{ border: `1.5px solid ${v.t.line2}`, animationDelay: v.hero.d0 }}
                              ></i>
                              <i
                                className="typ"
                                style={{ border: `1.5px solid ${v.t.line2}`, animationDelay: v.hero.d1 }}
                              ></i>
                              <i
                                className="typ"
                                style={{ border: `1.5px solid ${v.t.line2}`, animationDelay: v.hero.d2 }}
                              ></i>
                              <i
                                className="typ"
                                style={{ border: `1.5px solid ${v.t.line2}`, animationDelay: v.hero.d3 }}
                              ></i>
                            </span>
                            <span
                              style={{
                                marginTop: '2px',
                                height: '18px',
                                borderRadius: '6px',
                                background: v.t.greenBtn,
                                color: v.t.onGreen,
                                fontSize: '8px',
                                fontWeight: '800',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              {'OK'}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <b
                    style={{
                      alignSelf: 'center',
                      marginTop: '6px',
                      fontSize: '18px',
                      fontWeight: '800',
                      textAlign: 'center',
                    }}
                  >
                    {'Check '}
                    <span className="mono num" style={{ fontSize: '16.5px' }}>
                      {'0712 345 678'}
                    </span>
                    {"'s phone"}
                  </b>
                  <span
                    style={{
                      alignSelf: 'center',
                      marginTop: '6px',
                      maxWidth: '300px',
                      textAlign: 'center',
                      fontSize: '14px',
                      lineHeight: '1.5',
                      color: v.t.ink2,
                    }}
                  >
                    {'They should see a prompt to pay '}
                    <b className="num" style={{ color: v.t.ink }}>
                      {'KSh 1,293'}
                    </b>
                    {' via M-Pesa. This updates automatically once they respond.'}
                  </span>
                  <div
                    role="status"
                    aria-live="polite"
                    style={{
                      marginTop: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                      padding: '14px',
                      borderRadius: '18px',
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                    }}
                  >
                    {v.rows.map((pr, i) => (
                      <Fragment key={i}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            opacity: pr.op,
                            transition: 'opacity .3s',
                          }}
                        >
                          <span
                            style={{
                              flex: 'none',
                              width: '24px',
                              height: '24px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {pr.run && (
                              <>
                                <span
                                  className="spinS"
                                  style={{ width: '20px', height: '20px', color: v.t.greenBtn }}
                                ></span>
                              </>
                            )}
                            {pr.ok && (
                              <>
                                <span
                                  className="ok"
                                  style={{
                                    width: '22px',
                                    height: '22px',
                                    borderRadius: '999px',
                                    background: '#36C26A',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <svg
                                    width="12"
                                    height="12"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#04210F"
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
                            {pr.wait && (
                              <>
                                <span
                                  style={{
                                    width: '10px',
                                    height: '10px',
                                    boxSizing: 'border-box',
                                    borderRadius: '999px',
                                    border: `2px solid ${v.t.line2}`,
                                  }}
                                ></span>
                              </>
                            )}
                            {pr.idle && (
                              <>
                                <span
                                  style={{
                                    width: '20px',
                                    height: '20px',
                                    boxSizing: 'border-box',
                                    borderRadius: '999px',
                                    border: `2px solid ${v.t.ink3}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <span
                                    style={{ width: '6px', height: '2px', borderRadius: '2px', background: v.t.ink3 }}
                                  ></span>
                                </span>
                              </>
                            )}
                          </span>
                          <span
                            style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '1px' }}
                          >
                            <b style={{ fontSize: '14px' }}>{pr.label}</b>
                            <span style={{ fontSize: '12px', color: v.t.ink3 }}>{pr.sub}</span>
                          </span>
                        </div>
                      </Fragment>
                    ))}
                    {v.foot.timer && (
                      <>
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                            paddingTop: '12px',
                            borderTop: `1px solid ${v.t.sep}`,
                          }}
                        >
                          <span
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              fontSize: '12px',
                              fontWeight: '600',
                              color: v.t.ink3,
                            }}
                          >
                            <span>{v.foot.timerL}</span>
                            <span className="num">{v.foot.left}</span>
                          </span>
                          <span
                            style={{ height: '4px', borderRadius: '999px', background: v.t.surf2, overflow: 'hidden' }}
                          >
                            <span
                              className="bar"
                              style={{
                                display: 'block',
                                height: '100%',
                                width: v.foot.pct,
                                borderRadius: '999px',
                                background: v.t.greenBtn,
                              }}
                            ></span>
                          </span>
                        </div>
                      </>
                    )}
                    {v.foot.trouble && (
                      <>
                        <div
                          className="banIn"
                          role="alert"
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '12px',
                            paddingTop: '12px',
                            borderTop: `1px solid ${v.t.sep}`,
                          }}
                        >
                          <span
                            style={{
                              flex: 'none',
                              width: '30px',
                              height: '30px',
                              borderRadius: '9px',
                              background: v.t.surf2,
                              color: v.t.ink2,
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
                              <path d="M2 8.8a15 15 0 0 1 4.2-2.6M10.7 5.1A15 15 0 0 1 22 8.8M5 12.5a10 10 0 0 1 5.2-2.7M16.4 10.7A10 10 0 0 1 19 12.5M8.5 16.2a5 5 0 0 1 7 0M12 20h.01M3 3l18 18"></path>
                            </svg>
                          </span>
                          <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                            <b style={{ fontSize: '13.5px' }}>{'Having trouble checking status'}</b>
                            <span style={{ fontSize: '12.5px', lineHeight: '1.45', color: v.t.ink2 }}>
                              {"You can go back and try again — this won't cancel a payment they already approved."}
                            </span>
                            <span
                              style={{
                                marginTop: '3px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '7px',
                                fontSize: '12px',
                                fontWeight: '700',
                                color: v.t.ink3,
                              }}
                            >
                              <span
                                className="spinS"
                                style={{ width: '12px', height: '12px', borderWidth: '2px' }}
                              ></span>
                              {'Still trying'}
                            </span>
                          </span>
                        </div>
                      </>
                    )}
                    {v.foot.timedOut && (
                      <>
                        <div
                          className="banIn"
                          role="alert"
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px',
                            paddingTop: '12px',
                            borderTop: `1px solid ${v.t.sep}`,
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                            <span
                              style={{
                                flex: 'none',
                                width: '30px',
                                height: '30px',
                                borderRadius: '9px',
                                background: v.t.surf2,
                                color: v.t.ink2,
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
                                <circle cx="12" cy="13" r="8"></circle>
                                <path d="M12 9v4l2.5 2M9 2h6"></path>
                              </svg>
                            </span>
                            <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                              <b style={{ fontSize: '13.5px' }}>{'Still no answer after 2 minutes'}</b>
                              <span style={{ fontSize: '12.5px', lineHeight: '1.45', color: v.t.ink2 }}>
                                {'They may have missed the prompt — check again, or go back and check the number.'}
                              </span>
                            </span>
                          </div>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button
                              className="press"
                              onClick={v.checkAgain}
                              style={{
                                flex: '1',
                                height: '44px',
                                borderRadius: '999px',
                                border: '0',
                                background: v.t.action,
                                color: '#FFFFFF',
                                font: 'inherit',
                                fontSize: '14px',
                                fontWeight: '700',
                              }}
                            >
                              {'Check again'}
                            </button>
                            <button
                              className="press"
                              onClick={v.back}
                              style={{
                                flex: '1',
                                height: '44px',
                                borderRadius: '999px',
                                border: '0',
                                background: v.t.surf2,
                                color: v.t.blue,
                                font: 'inherit',
                                fontSize: '14px',
                                fontWeight: '700',
                              }}
                            >
                              {'Change number'}
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <div
                  style={{
                    flex: 'none',
                    padding: '10px 28px 26px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  {v.tip.on && (
                    <>
                      <span
                        className="rise"
                        role="status"
                        style={{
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
                  <span style={{ textAlign: 'center', fontSize: '12.5px', lineHeight: '1.45', color: v.t.ink3 }}>
                    {"Going back won't cancel the prompt. If they approve later, the money still lands in your wallet."}
                  </span>
                </div>
              </div>
            </>
          )}
          {v.is.ok && (
            <>
              <div className="pgF" style={{ flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}>
                <div
                  aria-hidden="true"
                  style={{ position: 'absolute', inset: '0', overflow: 'hidden', pointerEvents: 'none' }}
                >
                  {v.confetti.map((f, i) => (
                    <Fragment key={i}>
                      <i
                        className="conf"
                        style={{ left: f.x, background: f.c, animationDelay: f.d, '--dx': f.dx, '--r': f.r }}
                      ></i>
                    </Fragment>
                  ))}
                </div>
                <div
                  role="status"
                  style={{
                    flex: '1',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    padding: '0 24px',
                    textAlign: 'center',
                  }}
                >
                  <span
                    className="badge"
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '999px',
                      background: v.t.greenBtn,
                      color: v.t.onGreen,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 16px 40px rgba(54,194,106,.3)',
                    }}
                  >
                    <svg
                      width="46"
                      height="46"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                  </span>
                  <h1
                    className="rise"
                    style={{
                      animationDelay: '.2s',
                      margin: '12px 0 0',
                      fontSize: '28px',
                      fontWeight: '800',
                      letterSpacing: '-.6px',
                    }}
                  >
                    {'Payment received'}
                  </h1>
                  <span
                    className="rise"
                    style={{ animationDelay: '.3s', fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}
                  >
                    <b className="num" style={{ color: v.t.ink }}>
                      {'KSh 1,293'}
                    </b>
                    {' from '}
                    <span className="mono num" style={{ fontSize: '14px' }}>
                      {'0712 345 678'}
                    </span>
                    {' is in your wallet.'}
                  </span>
                  <div
                    className="rise"
                    style={{
                      animationDelay: '.4s',
                      alignSelf: 'stretch',
                      marginTop: '14px',
                      borderRadius: '20px',
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      overflow: 'hidden',
                      textAlign: 'left',
                    }}
                  >
                    {' '}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '16px',
                      }}
                    >
                      <span style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <span style={{ fontSize: '12.5px', fontWeight: '700', color: v.t.ink3 }}>
                          {'Everyday balance'}
                        </span>
                        <span className="num" style={{ fontSize: '30px', fontWeight: '800', letterSpacing: '-.8px' }}>
                          {'$95.50'}
                        </span>
                      </span>
                      <span
                        className="plus num"
                        style={{
                          padding: '6px 11px',
                          borderRadius: '999px',
                          background: v.t.greenBg,
                          color: v.t.green,
                          fontSize: '14px',
                          fontWeight: '800',
                        }}
                      >
                        {'+ $10.00'}
                      </span>
                    </div>{' '}
                    {v.okRows.map((r, i) => (
                      <Fragment key={i}>
                        {' '}
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '12px',
                            padding: '12px 16px',
                            borderTop: `1px solid ${v.t.sep}`,
                            fontSize: '13.5px',
                          }}
                        >
                          <span style={{ color: v.t.ink2 }}>{r.k}</span>
                          <span className="num" style={{ fontWeight: '700' }}>
                            {r.v}
                          </span>
                        </div>{' '}
                      </Fragment>
                    ))}{' '}
                  </div>
                </div>
                <div
                  style={{
                    flex: 'none',
                    padding: '10px 16px 26px',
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
                  <button
                    className="press"
                    onClick={v.done}
                    style={{
                      height: '56px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.t.action,
                      color: '#FFFFFF',
                      font: 'inherit',
                      fontSize: '16px',
                      fontWeight: '700',
                    }}
                  >
                    {'Done'}
                  </button>
                  <button
                    className="press"
                    onClick={v.toActivity}
                    style={{
                      height: '44px',
                      borderRadius: '999px',
                      border: '0',
                      background: 'transparent',
                      color: v.t.blue,
                      font: 'inherit',
                      fontSize: '14.5px',
                      fontWeight: '700',
                    }}
                  >
                    {'See it in Activity'}
                  </button>
                  <button
                    className="press"
                    onClick={v.restart}
                    style={{
                      height: '36px',
                      borderRadius: '999px',
                      border: '0',
                      background: 'transparent',
                      color: v.t.ink3,
                      font: 'inherit',
                      fontSize: '13px',
                      fontWeight: '700',
                      visibility: 'hidden',
                    }}
                  >
                    {'Demo: start over'}
                  </button>
                </div>
              </div>
            </>
          )}
          {v.is.fail && (
            <>
              <div className="pgF" style={{ flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}>
                <div
                  role="status"
                  style={{
                    flex: '1',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    padding: '0 24px',
                    textAlign: 'center',
                  }}
                >
                  <span
                    className="badge"
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '999px',
                      background: v.t.coralBg,
                      border: `1.5px solid ${v.t.coral}`,
                      color: v.t.coral,
                      boxSizing: 'border-box',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M7 7l10 10M17 7L7 17"></path>
                    </svg>
                  </span>
                  <h1
                    className="rise"
                    style={{
                      animationDelay: '.2s',
                      margin: '12px 0 0',
                      fontSize: '28px',
                      fontWeight: '800',
                      letterSpacing: '-.6px',
                    }}
                  >
                    {'Payment not completed'}
                  </h1>
                  <span
                    className="rise"
                    style={{ animationDelay: '.3s', fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}
                  >
                    {v.failText}
                  </span>
                  <div
                    className="rise"
                    style={{
                      animationDelay: '.4s',
                      alignSelf: 'stretch',
                      marginTop: '14px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      padding: '14px',
                      borderRadius: '18px',
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      textAlign: 'left',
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
                      </svg>
                    </span>
                    <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                      <b style={{ fontSize: '14px' }}>{'No money moved'}</b>
                      <span style={{ fontSize: '12.5px', lineHeight: '1.45', color: v.t.ink2 }}>
                        {'M-Pesa said: “'}
                        {v.failDesc}
                        {'”'}
                      </span>
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    flex: 'none',
                    padding: '10px 16px 26px',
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
                  <button
                    className="press"
                    onClick={v.tryAgain}
                    style={{
                      height: '56px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.t.action,
                      color: '#FFFFFF',
                      font: 'inherit',
                      fontSize: '16px',
                      fontWeight: '700',
                    }}
                  >
                    {'Send the prompt again'}
                  </button>
                  <button
                    className="press"
                    onClick={v.done}
                    style={{
                      height: '50px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.t.surf2,
                      color: v.t.ink,
                      font: 'inherit',
                      fontSize: '15px',
                      fontWeight: '700',
                    }}
                  >
                    {'Done'}
                  </button>
                </div>
              </div>
            </>
          )}
          {v.leave && (
            <>
              <div
                className="dim"
                style={{
                  position: 'absolute',
                  inset: '0',
                  zIndex: '40',
                  background: v.t.scrim,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  className="alert"
                  role="alertdialog"
                  aria-labelledby="lvT"
                  style={{
                    width: '300px',
                    borderRadius: '22px',
                    background: v.t.alertBg,
                    overflow: 'hidden',
                    textAlign: 'center',
                    boxShadow: '0 24px 60px rgba(0,0,0,.35)',
                  }}
                >
                  {' '}
                  <div
                    style={{
                      padding: '22px 18px 18px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <b id="lvT" style={{ fontSize: '17px', fontWeight: '800' }}>
                      {'Stop waiting here?'}
                    </b>
                    <span style={{ fontSize: '13.5px', lineHeight: '1.5', color: v.t.ink2 }}>
                      {
                        'The prompt stays open on their phone. If they approve, the money still arrives and shows in Activity.'
                      }
                    </span>
                  </div>{' '}
                  <button
                    className="press"
                    onClick={v.stay}
                    style={{
                      display: 'block',
                      width: '100%',
                      height: '50px',
                      border: '0',
                      borderTop: `1px solid ${v.t.sep}`,
                      background: 'transparent',
                      color: v.t.blue,
                      font: 'inherit',
                      fontSize: '16px',
                      fontWeight: '800',
                    }}
                  >
                    {'Keep waiting'}
                  </button>{' '}
                  <button
                    className="press"
                    onClick={v.goBack}
                    style={{
                      display: 'block',
                      width: '100%',
                      height: '50px',
                      border: '0',
                      borderTop: `1px solid ${v.t.sep}`,
                      background: 'transparent',
                      color: v.t.ink2,
                      font: 'inherit',
                      fontSize: '16px',
                      fontWeight: '600',
                    }}
                  >
                    {'Go back'}
                  </button>{' '}
                </div>
              </div>
            </>
          )}
        </div>
      </>
    );
  }
}

export default MpesaWait;
