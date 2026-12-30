// @ts-nocheck
// Generated from the RecoveryAlert board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.num{font-variant-numeric:tabular-nums}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1),background-color .3s,color .3s;cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.96);transition-duration:.08s}
.pgF{animation:pgF .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes pgF{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}
.notif{animation:notif .7s .5s cubic-bezier(.34,1.3,.64,1) both;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.34,1.56,.64,1)}
.notif:active{transform:scale(.97);transition-duration:.08s}
@keyframes notif{from{opacity:0;transform:translateY(-24px) scale(.94)}to{opacity:1;transform:none}}
.hint{animation:hint 2s 1.6s ease-in-out infinite both}
@keyframes hint{0%,100%{opacity:.45}50%{opacity:1}}
.alarm{position:relative;width:96px;height:96px;border-radius:999px;display:flex;align-items:center;justify-content:center}
.alarm::before,.alarm::after{content:"";position:absolute;inset:0;border-radius:999px;border:2px solid var(--rc);animation:ring 2.2s ease-out infinite}
.alarm::after{animation-delay:1.1s}
@keyframes ring{from{transform:scale(1);opacity:.6}to{transform:scale(1.7);opacity:0}}
.wob{animation:wob .9s .3s cubic-bezier(.36,.07,.19,.97) both}
@keyframes wob{0%,100%{transform:rotate(0)}20%{transform:rotate(-10deg)}40%{transform:rotate(9deg)}60%{transform:rotate(-6deg)}80%{transform:rotate(3deg)}}
.cardIn{animation:cardIn .5s cubic-bezier(.2,.8,.2,1) both}
@keyframes cardIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.done{animation:done .6s cubic-bezier(.34,1.56,.64,1) both}
@keyframes done{from{transform:scale(.5);opacity:0}to{transform:none;opacity:1}}
.dck{stroke-dasharray:30;stroke-dashoffset:30;animation:dck .45s .25s cubic-bezier(.65,0,.35,1) forwards}
@keyframes dck{to{stroke-dashoffset:0}}
@keyframes dim{from{opacity:0}to{opacity:1}}
.dim{animation:dim .25s ease both}
.veil{animation:veil .5s cubic-bezier(.34,1.56,.64,1) both}
@keyframes veil{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}
.spin{width:40px;height:40px;box-sizing:border-box;border-radius:999px;border:3.5px solid currentColor;border-right-color:transparent;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.pgF,.notif,.hint,.wob,.cardIn,.done,.dim,.veil{animation:none}.alarm::before,.alarm::after{animation:none;opacity:0}.dck{animation:none;stroke-dashoffset:0}.press,.notif{transition:none}}`;

class RecoveryAlert extends Board {
  componentDidMount() {
    this.iClock = setInterval(() => this.setState({ now: Date.now() }), 1000);
    this.t0 = setTimeout(() => {}, 600);
  }
  componentWillUnmount() {
    clearInterval(this.iClock);
    clearTimeout(this.t0);
    clearTimeout(this.t1);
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
          action: '#1F5BD8',
          green: '#12803F',
          coral: '#D93A35',
          coralBtn: '#D93A35',
          coralBg: 'rgba(217,58,53,.1)',
          coralRing: 'rgba(217,58,53,.5)',
          coralEdge: 'rgba(217,58,53,.2)',
          coralGlow: '0 8px 22px rgba(217,58,53,.28)',
          titleCol: '#0B0B0F',
          amber: '#B45309',
          btnLine: 'rgba(11,22,48,.12)',
          footLine: 'rgba(11,22,48,.06)',
          scrim: 'rgba(11,11,15,.35)',
          okBg: 'rgba(18,128,63,.1)',
          blueBg: 'rgba(31,91,216,.1)',
          blue: '#1F5BD8',
          shadow: '0 1px 2px rgba(11,22,48,.06), 0 8px 24px rgba(11,22,48,.05)',
          lockBg: 'linear-gradient(180deg, #C9D3E6 0%, #E9EDF4 55%, #F4F5F7 100%)',
          lockInk: '#0B0B0F',
          notifBg: 'rgba(255,255,255,.72)',
          notifSub: '#4B4F5C',
          notifRed: '#D93A35',
        }
      : {
          bg: '#000000',
          surf: '#121214',
          surf2: '#1C1C20',
          ink: '#F5F5F7',
          ink2: '#A9A9B4',
          ink3: '#8B8B96',
          action: '#2F6BFF',
          green: '#5FDB8E',
          coral: '#FF6B66',
          coralBtn: '#E5443F',
          coralBg: 'rgba(240,82,77,.14)',
          coralRing: 'rgba(240,82,77,.55)',
          coralEdge: 'rgba(240,82,77,.25)',
          coralGlow: '0 8px 26px rgba(229,68,63,.3)',
          titleCol: '#F5F5F7',
          amber: '#FFB547',
          btnLine: 'rgba(255,255,255,.14)',
          footLine: 'rgba(255,255,255,.06)',
          scrim: 'rgba(0,0,0,.7)',
          okBg: 'rgba(95,219,142,.14)',
          blueBg: 'rgba(47,107,255,.16)',
          blue: '#7FA6FF',
          shadow: 'none',
          lockBg: 'linear-gradient(180deg, #1B2233 0%, #0B0D13 60%, #000000 100%)',
          lockInk: '#F5F5F7',
          notifBg: 'rgba(40,40,46,.72)',
          notifSub: '#C3C3CC',
          notifRed: '#FF7A75',
        };
    const buzz = p => {};
    const screen = st.s || 'lock';
    const now = st.now || Date.now();
    // In the demo the request started 4 minutes before the alert opened.
    const startedAt = st.startedAt || (this.startedAt = this.startedAt || Date.now() - 4 * 60000);
    const H = 3600 * 1000;
    const done = startedAt + 48 * H;
    const left = Math.max(0, done - now);
    const two = n => String(n).padStart(2, '0');
    const hm = d => two(d.getHours()) + ':' + two(d.getMinutes());
    const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const MONL = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    const lab = d => d.getDate() + ' ' + MON[d.getMonth()] + ' · ' + hm(d);
    const nd = new Date(now);
    const result = st.result || null; // 'stopped' | 'me'
    return {
      t,
      is: { lock: screen === 'lock', alert: screen === 'alert', result: screen === 'result' },
      lock: { time: hm(nd), date: DAY[nd.getDay()] + ', ' + nd.getDate() + ' ' + MONL[nd.getMonth()] },
      open: () => {
        buzz(10);
        this.setState({ s: 'alert' });
      },
      a: {
        time: hm(new Date(startedAt)),
        clock:
          two(Math.floor(left / H)) +
          ':' +
          two(Math.floor(left / 60000) % 60) +
          ':' +
          two(Math.floor(left / 1000) % 60),
        rows: [
          { k: 'Started', v: lab(new Date(startedAt)), c: t.ink, sep: '1px solid transparent' },
          { k: 'Approved by', v: '2 of 3', c: t.ink, sep: '1px solid ' + t.surf2 },
          { k: 'Completes', v: lab(new Date(done)), c: t.amber, sep: '1px solid ' + t.surf2 },
        ],
        chans: [
          {
            label: 'Push',
            d: 'M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5zM11 18.5h2',
          },
          { label: 'SMS', d: 'M4 5h16v11H9l-5 4z' },
          { label: 'Email', d: 'M3.5 6h17v12h-17zM3.5 6.5L12 13l8.5-6.5' },
        ],
      },
      stop: () => {
        buzz([20, 50, 20]);
        this.setState({ veil: true });
        clearTimeout(this.t1);
        this.t1 = setTimeout(() => {
          buzz([10, 40, 18]);
          this.setState({ veil: false, s: 'result', result: 'stopped' });
        }, 1300);
      },
      wasMe: () => {
        buzz(10);
        this.setState({ s: 'result', result: 'me' });
      },
      res:
        result === 'me'
          ? {
              title: 'Okay, it carries on',
              text:
                'Your wallet moves to the new phone at ' +
                lab(new Date(done)) +
                '. This phone stops working with it then.',
              bg: t.blueBg,
              fg: t.blue,
              shape: 'M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z',
              mark: 'M9.5 12l2 2 3.5-4',
            }
          : {
              title: 'Recovery stopped',
              text: 'Your wallet stays with you on this phone. Nobody can move it with that request.',
              bg: t.okBg,
              fg: t.green,
              shape: 'M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z',
              mark: 'M8.5 12l2.5 2.5 4.5-5',
            },
      replay: () => {
        this.startedAt = Date.now() - 4 * 60000;
        this.setState({ s: 'lock', result: null, startedAt: this.startedAt });
        this.t0 = setTimeout(() => buzz([30, 80, 30, 80, 30]), 600);
      },
      veil: { on: !!st.veil },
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
          {v.is.lock && (
            <>
              <div
                className="pgF"
                style={{
                  position: 'absolute',
                  inset: '0',
                  background: v.t.lockBg,
                  color: v.t.lockInk,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '74px 12px 40px',
                  boxSizing: 'border-box',
                }}
              >
                <span style={{ fontSize: '17px', fontWeight: '600', opacity: '.85' }}>{v.lock.date}</span>
                <b
                  className="num"
                  style={{ fontSize: '84px', fontWeight: '700', letterSpacing: '-3px', lineHeight: '1' }}
                >
                  {v.lock.time}
                </b>
                <div style={{ flex: '1' }}></div>
                <span
                  style={{
                    alignSelf: 'flex-start',
                    margin: '0 0 8px 10px',
                    fontSize: '13px',
                    fontWeight: '700',
                    opacity: '.7',
                  }}
                >
                  {'Notification Centre'}
                </span>
                <button
                  className="notif"
                  onClick={v.open}
                  aria-label="Time-sensitive JamiiPay alert: Someone is trying to recover your wallet. Tap to review."
                  style={{
                    width: '100%',
                    border: '0',
                    textAlign: 'left',
                    font: 'inherit',
                    color: 'inherit',
                    borderRadius: '26px',
                    padding: '14px 14px 14px',
                    background: v.t.notifBg,
                    backdropFilter: 'blur(24px) saturate(160%)',
                    WebkitBackdropFilter: 'blur(24px) saturate(160%)',
                    boxShadow: '0 12px 36px rgba(0,0,0,.35)',
                    display: 'flex',
                    gap: '12px',
                  }}
                >
                  <span
                    style={{
                      flex: 'none',
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: 'linear-gradient(145deg, #3D7BFF, #1F4FD0)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '800',
                      fontSize: '20px',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,.3)',
                    }}
                  >
                    {'J'}
                  </span>
                  <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '11.5px',
                        fontWeight: '800',
                        letterSpacing: '.4px',
                        color: v.t.notifRed,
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
                        <path d="M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2.5 1.5M9.5 2.5h5"></path>
                      </svg>
                      {'TIME SENSITIVE'}
                      <span style={{ flex: '1' }}></span>
                      <span style={{ fontWeight: '600', letterSpacing: '0', color: v.t.notifSub }}>{'now'}</span>
                    </span>
                    <b style={{ fontSize: '15px', lineHeight: '1.3' }}>{'Someone is trying to recover your wallet'}</b>
                    <span style={{ fontSize: '13.5px', lineHeight: '1.4', color: v.t.notifSub }}>
                      {"If this wasn't you, open JamiiPay and stop it now."}
                    </span>
                  </span>
                </button>
                <span
                  className="hint"
                  style={{ marginTop: '18px', fontSize: '13px', fontWeight: '600', opacity: '.7' }}
                >
                  {'Tap the alert to open it'}
                </span>
              </div>
            </>
          )}
          {v.is.alert && (
            <>
              <div className="pgF" style={{ flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}>
                <div
                  style={{
                    flex: 'none',
                    height: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                ></div>
                <div
                  className="scr"
                  style={{
                    flex: '1',
                    overflow: 'auto',
                    padding: '34px 20px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '14px',
                    textAlign: 'center',
                  }}
                >
                  <span className="alarm" style={{ '--rc': v.t.coralRing, background: v.t.coralBg, color: v.t.coral }}>
                    <svg
                      className="wob"
                      width="42"
                      height="42"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6zM12 8.5v4.5M12 16.2h.01"></path>
                    </svg>
                  </span>
                  <h1
                    style={{
                      margin: '12px 0 0',
                      fontWeight: '800',
                      fontSize: '27px',
                      letterSpacing: '-.7px',
                      lineHeight: '1.18',
                      color: v.t.titleCol,
                    }}
                  >
                    {'Someone is trying to recover your wallet'}
                  </h1>
                  <span style={{ maxWidth: '330px', fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}>
                    {'A recovery request was started at '}
                    {v.a.time}
                    {" today from a device in Nairobi. If this wasn't you, stop it now."}
                  </span>
                  <section
                    className="cardIn"
                    style={{
                      animationDelay: '120ms',
                      alignSelf: 'stretch',
                      marginTop: '6px',
                      borderRadius: '22px',
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      border: `1px solid ${v.t.coralEdge}`,
                      padding: '4px 16px',
                      textAlign: 'left',
                    }}
                  >
                    {' '}
                    {v.a.rows.map((r, i) => (
                      <Fragment key={i}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '10px',
                            padding: '13px 0',
                            borderTop: r.sep,
                            fontSize: '14px',
                          }}
                        >
                          <span style={{ color: v.t.ink2 }}>{r.k}</span>
                          <b className="num" style={{ color: r.c }}>
                            {r.v}
                          </b>
                        </div>
                      </Fragment>
                    ))}{' '}
                  </section>
                  <section
                    className="cardIn"
                    style={{
                      animationDelay: '200ms',
                      alignSelf: 'stretch',
                      borderRadius: '22px',
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      padding: '14px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontSize: '12.5px', color: v.t.ink3 }}>{'Moves to the new phone in'}</span>
                      <b
                        className="num"
                        role="timer"
                        style={{ fontSize: '22px', fontWeight: '800', letterSpacing: '-.4px' }}
                      >
                        {v.a.clock}
                      </b>
                    </span>
                    <span style={{ display: 'flex', gap: '6px' }}>
                      {v.a.chans.map((c, i) => (
                        <Fragment key={i}>
                          <span
                            title={c.label}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              height: '28px',
                              padding: '0 9px',
                              borderRadius: '999px',
                              background: v.t.surf2,
                              color: v.t.ink2,
                              fontSize: '11.5px',
                              fontWeight: '700',
                            }}
                          >
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d={c.d}></path>
                            </svg>
                            {c.label}
                          </span>
                        </Fragment>
                      ))}
                    </span>
                  </section>
                  <span style={{ fontSize: '12.5px', lineHeight: '1.5', color: v.t.ink3 }}>
                    {'Sent to your phone by push, SMS and email, even in quiet hours.'}
                  </span>
                </div>
                <div
                  style={{
                    flex: 'none',
                    padding: '10px 20px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    borderTop: `1px solid ${v.t.footLine}`,
                  }}
                >
                  <button
                    className="press"
                    onClick={v.stop}
                    style={{
                      height: '58px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.t.coralBtn,
                      color: '#FFFFFF',
                      font: 'inherit',
                      fontSize: '16.5px',
                      fontWeight: '800',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: v.t.coralGlow,
                    }}
                  >
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8"></path>
                    </svg>
                    {'Stop this recovery'}
                  </button>
                  <button
                    className="press"
                    onClick={v.wasMe}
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
                    {'This was me'}
                  </button>
                </div>
              </div>
            </>
          )}
          {v.is.result && (
            <>
              <div className="pgF" style={{ flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}>
                <div
                  style={{
                    flex: 'none',
                    height: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                ></div>
                <div
                  style={{
                    flex: '1',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '14px',
                    padding: '0 28px',
                    textAlign: 'center',
                  }}
                >
                  <span
                    className="done"
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '999px',
                      background: v.res.bg,
                      color: v.res.fg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg
                      width="46"
                      height="46"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={v.res.shape}></path>
                      <path className="dck" d={v.res.mark}></path>
                    </svg>
                  </span>
                  <h1
                    style={{
                      margin: '10px 0 0',
                      fontWeight: '800',
                      fontSize: '28px',
                      letterSpacing: '-.7px',
                      lineHeight: '1.15',
                    }}
                  >
                    {v.res.title}
                  </h1>
                  <span style={{ maxWidth: '320px', fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}>
                    {v.res.text}
                  </span>
                </div>
                <div
                  style={{
                    flex: 'none',
                    padding: '10px 20px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <button
                    className="press"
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
                    {'Back to wallet'}
                  </button>
                </div>
              </div>
            </>
          )}
          {v.veil.on && (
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
                  className="veil"
                  role="status"
                  aria-live="polite"
                  style={{
                    width: '220px',
                    padding: '28px 18px 24px',
                    boxSizing: 'border-box',
                    borderRadius: '28px',
                    background: v.t.surf,
                    boxShadow: '0 20px 50px rgba(0,0,0,.35)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '16px',
                  }}
                >
                  <span className="spin" style={{ color: v.t.coral }}></span>
                  <b style={{ fontSize: '16px' }}>{'Stopping recovery…'}</b>
                </div>
              </div>
            </>
          )}
        </div>
      </>
    );
  }
}

export default RecoveryAlert;
