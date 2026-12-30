// @ts-nocheck
// Generated from the Home board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.glass{background:rgba(30,30,34,.55);backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);border:1px solid rgba(255,255,255,.1);box-shadow:0 12px 32px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.14)}
.glass-l{background:rgba(255,255,255,.62);backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);border:1px solid rgba(255,255,255,.9);box-shadow:0 10px 30px rgba(20,24,40,.16),inset 0 1px 0 #fff}
.tab-ind{position:absolute;top:6px;bottom:6px;left:4px;width:calc((100% - 8px) / 5);border-radius:999px;transition:transform .55s cubic-bezier(.34,1.56,.64,1);pointer-events:none}.tab{position:relative;z-index:1;height:54px;margin:0 2px;border-radius:999px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-decoration:none;font-size:11px;letter-spacing:.1px;-webkit-tap-highlight-color:transparent;transition:color .25s}.tab-ic{position:relative;display:flex;transition:transform .5s cubic-bezier(.34,1.56,.64,1)}.tab-ic path{transition:fill-opacity .3s}.tab.on .tab-ic{transform:translateY(-1px) scale(1.1)}.tab:active .tab-ic{transform:scale(.86);transition-duration:.08s}.tab-dot{position:absolute;top:-1px;right:-3px;width:8px;height:8px;border-radius:999px;background:#FF7A2F}
a{color:#7FA6FF}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1);cursor:pointer}
.press:active{transform:scale(.94);transition-duration:.08s}
.track{transition:transform .6s cubic-bezier(.2,.8,.2,1)}
@media (prefers-reduced-motion:reduce){.track{transition:none}.press:active{transform:none}}
.isl{position:absolute;top:8px;left:50%;z-index:60;display:flex;align-items:center;gap:12px;height:56px;padding:0 22px 0 10px;box-sizing:border-box;border-radius:999px;background:#0B0B0F;border:1px solid rgba(255,255,255,.09);box-shadow:0 16px 40px rgba(0,0,0,.4);color:#F5F5F7;white-space:nowrap;transform-origin:50% 0;animation:islIn .7s cubic-bezier(.34,1.56,.64,1) both}
.isl.out{animation:islOut .34s cubic-bezier(.5,0,.9,.4) both}
@keyframes islIn{0%{opacity:0;transform:translateX(-50%) translateY(-22px) scale(.3,.55)}55%{opacity:1}100%{opacity:1;transform:translateX(-50%) scale(1)}}
@keyframes islOut{0%{opacity:1;transform:translateX(-50%) scale(1)}100%{opacity:0;transform:translateX(-50%) translateY(-16px) scale(.45,.7)}}
.isl-ic{position:relative;flex:none;width:36px;height:36px;border-radius:999px;background:#36C26A;display:flex;align-items:center;justify-content:center;animation:islPop .6s .12s cubic-bezier(.34,1.56,.64,1) both}
@keyframes islPop{0%{transform:scale(0)}100%{transform:scale(1)}}
.isl-ck{stroke-dasharray:22;stroke-dashoffset:22;animation:islDraw .42s .36s cubic-bezier(.65,0,.35,1) forwards}
@keyframes islDraw{to{stroke-dashoffset:0}}
.isl-sp{position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2.5px;border-radius:999px;opacity:0;animation:islSp .7s .42s cubic-bezier(.2,.8,.3,1) both}
@keyframes islSp{0%{opacity:1;transform:rotate(var(--a)) translateY(-14px) scale(1)}100%{opacity:0;transform:rotate(var(--a)) translateY(-34px) scale(.3)}}
.isl-c{display:flex;flex-direction:column;gap:1px;animation:islC .4s .22s ease-out both}
@keyframes islC{0%{opacity:0;transform:translateX(-8px)}100%{opacity:1;transform:none}}
.isl-c b{font-size:14px;font-weight:700}
.isl-s{font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;color:#8B8B96}
@media (prefers-reduced-motion:reduce){.isl,.isl *{animation-duration:.01s!important;animation-delay:0s!important}}
@keyframes payIn{from{opacity:0;transform:translateY(-26px) scale(.96)}to{opacity:1;transform:none}}
.payIn{animation:payIn .7s cubic-bezier(.34,1.56,.64,1) both}`;

class Home extends Board {
  componentDidMount() {
    this.tm = setInterval(() => this.setState({ i: (((this.state && this.state.i) || 0) + 1) % 4 }), 4000);
  }
  componentWillUnmount() {
    clearTimeout(this.tA);
    clearTimeout(this.tB);
    clearTimeout(this.tC);
    clearInterval(this.tm);
  }
  renderVals() {
    const ct = (this.state && this.state.ct) || null;
    const copyDo = what => {
      clearTimeout(this.tA);
      clearTimeout(this.tB);
      clearTimeout(this.tC);
      this.setState({ ct: null });
      this.tC = setTimeout(() => this.setState({ ct: { what, out: false } }), 30);
      this.tA = setTimeout(() => this.setState({ ct: { what, out: true } }), 2100);
      this.tB = setTimeout(() => this.setState({ ct: null }), 2450);
    };
    const toast = { on: !!ct, cls: ct && ct.out ? 'isl out' : 'isl', what: ct ? ct.what : '' };
    const light = (this.props.theme ?? 'dark') === 'light';
    const t = light
      ? {
          bg: '#F4F6FA',
          surf: '#FFFFFF',
          surf2: '#EEF2F8',
          ink: '#0B1630',
          ink2: '#48556E',
          ink3: '#5F6B84',
          line: '#E4E8F0',
          blue: '#1D4ED8',
          green: '#12803F',
          nav: '#FFFFFF',
          pill: 'rgba(11,11,15,.06)',
          glassCls: 'glass-l',
          btn: 'rgba(255,255,255,.75)',
          btnLine: 'rgba(11,22,48,.08)',
          glow: 'radial-gradient(110% 80% at 90% -20%, rgba(47,107,255,.16) 0%, rgba(47,107,255,0) 60%), radial-gradient(80% 60% at -10% -10%, rgba(255,122,47,.12) 0%, rgba(255,122,47,0) 55%)',
          shadow: '0 1px 2px rgba(11,22,48,.06), 0 8px 24px rgba(11,22,48,.06)',
        }
      : {
          bg: '#000000',
          surf: '#121214',
          surf2: '#1C1C20',
          ink: '#F5F5F7',
          ink2: '#A9A9B4',
          ink3: '#8B8B96',
          line: 'rgba(255,255,255,.07)',
          blue: '#7FA6FF',
          green: '#5FDB8E',
          nav: '#0A0A0B',
          pill: 'rgba(255,255,255,.12)',
          glassCls: 'glass',
          btn: 'rgba(255,255,255,.07)',
          btnLine: 'rgba(255,255,255,.1)',
          glow: 'radial-gradient(110% 80% at 90% -20%, rgba(47,107,255,.34) 0%, rgba(47,107,255,0) 60%), radial-gradient(80% 60% at -10% -10%, rgba(255,122,47,.2) 0%, rgba(255,122,47,0) 55%)',
          shadow: 'none',
        };
    const i = (this.state && this.state.i) || 0;
    const tint = (c, a) => (light ? c + '1A' : c + '2E');
    const actions = [
      { label: 'Receive', d: 'M12 5v14M6 13l6 6 6-6', fg: light ? '#12803F' : '#5FDB8E', bg: tint('#36C26A') },
      { label: 'Send', d: 'M12 19V5M6 11l6-6 6 6', fg: light ? '#1D4ED8' : '#7FA6FF', bg: tint('#2F6BFF') },
      {
        label: 'Scan',
        d: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16',
        fg: light ? '#B53D0C' : '#FFA36B',
        bg: tint('#FF7A2F'),
      },
      {
        label: 'Savings',
        d: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
        fg: light ? '#5B3FC4' : '#B9A4FF',
        bg: tint('#7048E8'),
      },
    ];
    const names = ['Protect your wallet', 'Save together', 'Top up with M-Pesa', 'Back up your key'];
    const tb = this.state && this.state.tb != null ? this.state.tb : 0;
    const tabs = [
      {
        label: 'Wallet',
        shape:
          'M3 7.5A3.5 3.5 0 0 1 6.5 4H17a2 2 0 0 1 2 2v2h.5A1.5 1.5 0 0 1 21 9.5v8.5a2 2 0 0 1-2 2H6.5A3.5 3.5 0 0 1 3 16.5z',
        detail: 'M3 7.5A2.5 2.5 0 0 0 5.5 10H21M16 15h1.5',
      },
      {
        label: 'Contacts',
        shape: 'M9 11.5a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5zM2.5 20.5a6.5 6.5 0 0 1 13 0z',
        detail: 'M16 4.3a3.6 3.6 0 0 1 0 6.9M18.6 14.3a6.3 6.3 0 0 1 3 6.2',
      },
      {
        label: 'Groups',
        shape:
          'M12 14.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2zM12 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM4.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
        detail: 'M8.6 5.2a8.2 8.2 0 0 0-4.5 7.9M15.4 5.2a8.2 8.2 0 0 1 4.5 7.9M8 20.6a8.2 8.2 0 0 0 8 0',
      },
      {
        label: 'Activity',
        shape:
          'M5 3.5A1.5 1.5 0 0 1 6.5 2h11A1.5 1.5 0 0 1 19 3.5V21l-2.33-1.5L14.33 21 12 19.5 9.67 21l-2.34-1.5L5 21z',
        detail: 'M9 7.5h6M9 11.5h6M9 15.5h3.5',
        dot: true,
      },
      {
        label: 'Settings',
        shape: 'M15 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM9 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
        detail: 'M3.5 7h9M17.5 7h3M3.5 17h3M11.5 17h9',
      },
    ];
    const hide = !!(this.state && this.state.hide);
    const hr = new Date().getHours();
    const bal = (this.state && this.state.bal) || 1240.5;
    const balText = '$' + bal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const pays = (
      (this.state && this.state.pays) || [
        { id: 'w', i: 'W', name: 'Wanjiru M.', sub: 'Received · 9:41 am', amt: '+$50.00' },
        { id: 'd', i: 'D', name: 'David, London', sub: 'Received from abroad · 8:02 am', amt: '+$200.00' },
        { id: 'k', i: 'K', name: 'Kevin Otieno', sub: 'Sent · Yesterday', amt: '−$12.50' },
      ]
    ).map(p => ({
      ...p,
      cls: p.fresh ? 'payIn' : '',
      fg: p.amt[0] === '+' ? t.green : t.ink2,
      amtC: p.amt[0] === '+' ? t.green : t.ink,
    }));
    return {
      pays,
      toast,
      copyName: () => copyDo('amina7'),
      t,
      actions,
      glassCls: t.glassCls,
      greet: hr < 12 ? 'Habari za asubuhi' : hr < 17 ? 'Habari za mchana' : 'Habari za jioni',
      balMain: hide ? '$•••' : balText.slice(0, -3),
      balCents: hide ? '' : balText.slice(-3),
      balKes: hide ? 'Hidden · tap the eye to show' : '≈ KSh ' + Math.round(bal * 129).toLocaleString('en-US'),
      savings: hide ? '•••' : '$3,400.00',
      hideLabel: hide ? 'Show balance' : 'Hide balance',
      eye: hide
        ? 'M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A10 10 0 0 1 12 5c5 0 9 4.5 10 7-.4 1-1.2 2.3-2.4 3.5M6.6 6.6C4.4 8 2.9 10 2 12c1 2.5 5 7 10 7 1.9 0 3.6-.6 5-1.5'
        : 'M2 12c1-2.5 5-7 10-7s9 4.5 10 7c-1 2.5-5 7-10 7S3 14.5 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
      toggleHide: () => this.setState({ hide: !hide }),
      offset: '-' + i * 362 + 'px',
      dots: names.map((n, k) => ({
        label: 'Show ' + n,
        w: k === i ? '22px' : '8px',
        bg: k === i ? '#FF7A2F' : light ? '#CBD3E1' : '#2E2E34',
        go: () => this.setState({ i: k }),
      })),
      tabs: tabs.map((x, k) => ({
        ...x,
        cls: k === tb ? 'tab on' : 'tab',
        current: k === tb ? 'page' : 'false',
        color: k === tb ? t.blue : t.ink3,
        fo: k === tb ? '.22' : '0',
        weight: k === tb ? '700' : '600',
        dot: !!x.dot && k !== tb,
        go: e => {
          e && e.preventDefault && e.preventDefault();
          this.setState({ tb: k });
        },
      })),
      nav: {
        ind: light ? 'rgba(11,11,15,.07)' : 'rgba(255,255,255,.13)',
        indShadow: light
          ? 'inset 0 1px 0 rgba(255,255,255,.9)'
          : 'inset 0 1px 0 rgba(255,255,255,.16), 0 0 0 .5px rgba(255,255,255,.06)',
        ring: light ? '#FFFFFF' : '#1E1E22',
        move: 'translateX(' + tb * 100 + '%)',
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
          <div
            className="scr"
            style={{
              flex: '1',
              overflow: 'auto',
              padding: '14px 20px 100px',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
            }}
          >
            <div
              style={{
                margin: '-14px -20px 0',
                padding: '14px 20px 22px',
                background: v.t.glow,
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span
                  style={{
                    flex: 'none',
                    width: '50px',
                    height: '50px',
                    borderRadius: '999px',
                    padding: '2.5px',
                    boxSizing: 'border-box',
                    background: 'conic-gradient(from 210deg, #39B94A, #2F6BFF, #FF5F3A, #FFC23F, #39B94A)',
                  }}
                >
                  <span
                    style={{
                      width: '100%',
                      height: '100%',
                      boxSizing: 'border-box',
                      borderRadius: '999px',
                      border: `2.5px solid ${v.t.bg}`,
                      background: v.t.surf2,
                      color: v.t.ink,
                      fontWeight: '800',
                      fontSize: '18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {'A'}
                  </span>
                </span>
                <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '1px' }}>
                  <span style={{ fontSize: '13px', color: v.t.ink2 }}>{v.greet}</span>
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                      fontWeight: '800',
                      fontSize: '24px',
                      letterSpacing: '-.5px',
                      lineHeight: '1.1',
                    }}
                  >
                    {'Amina'}
                  </span>
                </div>
                <button
                  className="press"
                  aria-label="Scan to pay"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '999px',
                    border: `1px solid ${v.t.btnLine}`,
                    background: v.t.btn,
                    color: v.t.ink,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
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
                    <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"></path>
                  </svg>
                </button>
                <button
                  className="press"
                  aria-label="Notifications, 2 new"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '999px',
                    border: `1px solid ${v.t.btnLine}`,
                    background: v.t.btn,
                    color: v.t.ink,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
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
                    <path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"></path>
                    <path d="M10 20a2 2 0 0 0 4 0"></path>
                  </svg>
                  <span
                    style={{
                      position: 'absolute',
                      top: '-2px',
                      right: '-2px',
                      minWidth: '18px',
                      height: '18px',
                      padding: '0 5px',
                      boxSizing: 'border-box',
                      borderRadius: '999px',
                      border: `2px solid ${v.t.bg}`,
                      background: '#FF5F3A',
                      color: '#fff',
                      fontSize: '10px',
                      fontWeight: '800',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {'2'}
                  </span>
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: v.t.ink2 }}>{'Total balance'}</span>
                  <button
                    className="press"
                    onClick={v.toggleHide}
                    aria-label={v.hideLabel}
                    style={{
                      width: '32px',
                      height: '32px',
                      border: '0',
                      borderRadius: '999px',
                      background: 'transparent',
                      color: v.t.ink2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={v.eye}></path>
                    </svg>
                  </button>
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                    fontWeight: '800',
                    fontSize: '52px',
                    letterSpacing: '-1.8px',
                    lineHeight: '1',
                  }}
                >
                  {v.balMain}
                  <span style={{ color: v.t.ink3 }}>{v.balCents}</span>
                </div>
                <span style={{ fontSize: '14px', color: v.t.ink2 }}>{v.balKes}</span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  className="press"
                  onClick={v.copyName}
                  aria-label="Copy payment name amina7"
                  style={{
                    height: '40px',
                    padding: '0 14px',
                    borderRadius: '999px',
                    border: `1px solid ${v.t.btnLine}`,
                    background: v.t.btn,
                    color: v.t.ink,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    font: "700 14px 'JetBrains Mono', monospace",
                  }}
                >
                  {'amina'}
                  <span style={{ color: v.t.green }}>{'7'}</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={v.t.ink2}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="9" y="9" width="11" height="11" rx="2"></rect>
                    <path d="M5 15V5a1 1 0 0 1 1-1h10"></path>
                  </svg>
                </button>
                <button
                  className="press"
                  style={{
                    flex: '1',
                    height: '40px',
                    padding: '0 14px',
                    borderRadius: '999px',
                    border: `1px solid ${v.t.btnLine}`,
                    background: v.t.btn,
                    color: v.t.ink,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    font: "600 14px 'Plus Jakarta Sans Variable', sans-serif",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={v.t.green}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                    <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
                  </svg>
                  <span style={{ flex: '1', textAlign: 'left' }}>{'Savings'}</span>
                  <span>{v.savings}</span>
                </button>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '10px' }}>
              {v.actions.map((a, i) => (
                <Fragment key={i}>
                  <button
                    className="press"
                    style={{
                      border: '0',
                      background: 'transparent',
                      color: v.t.ink,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '0',
                      font: "600 13px 'Plus Jakarta Sans Variable', sans-serif",
                    }}
                  >
                    <span
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '20px',
                        background: a.bg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={a.fg}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={a.d}></path>
                      </svg>
                    </span>{' '}
                    {a.label}{' '}
                  </button>
                </Fragment>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ overflow: 'hidden', borderRadius: '24px' }}>
                {' '}
                <div className="track" style={{ display: 'flex', gap: '12px', transform: `translateX(${v.offset})` }}>
                  <div
                    style={{
                      flex: 'none',
                      width: '350px',
                      height: '156px',
                      boxSizing: 'border-box',
                      borderRadius: '24px',
                      background: 'linear-gradient(135deg,#1E3A8A,#2F6BFF 70%,#3B82F6)',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '0 18px',
                      color: '#fff',
                    }}
                  >
                    <svg
                      width="170"
                      height="170"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.4"
                      aria-hidden="true"
                      style={{ position: 'absolute', right: '-36px', bottom: '-44px', opacity: '.13' }}
                    >
                      <path d="M12 3l8 3.5v5c0 4.5-3.4 8-8 9.5-4.6-1.5-8-5-8-9.5v-5z"></path>
                    </svg>
                    <div
                      style={{
                        flex: 'none',
                        width: '76px',
                        height: '76px',
                        borderRadius: '999px',
                        background: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 20px rgba(0,0,0,.18)',
                      }}
                    >
                      <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M24 5l15 6v10c0 9.5-6.4 17-15 21-8.6-4-15-11.5-15-21V11z" fill="#2F6BFF"></path>
                        <path d="M24 5l15 6v10c0 9.5-6.4 17-15 21z" fill="#1E3A8A"></path>
                        <path
                          d="M16.5 24l5 5 10-10"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        alignItems: 'flex-start',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,.22)',
                          fontSize: '12px',
                          fontWeight: '700',
                        }}
                      >
                        {'Not protected yet'}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                          fontWeight: '800',
                          fontSize: '21px',
                          letterSpacing: '-.4px',
                          lineHeight: '1.1',
                        }}
                      >
                        {'Protect your wallet'}
                      </span>
                      <span style={{ fontSize: '13px', opacity: '.9' }}>{'Add 2 guardians to recover it'}</span>
                      <button
                        className="press"
                        style={{
                          marginTop: '2px',
                          height: '34px',
                          padding: '0 14px',
                          border: '0',
                          borderRadius: '999px',
                          background: '#fff',
                          color: '#1E3A8A',
                          font: "700 13px 'Plus Jakarta Sans Variable', sans-serif",
                        }}
                      >
                        {'Open →'}
                      </button>
                    </div>
                  </div>
                  <div
                    style={{
                      flex: 'none',
                      width: '350px',
                      height: '156px',
                      boxSizing: 'border-box',
                      borderRadius: '24px',
                      background: 'linear-gradient(135deg,#D9480F,#FF7A2F 60%,#FFB443)',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '0 18px',
                      color: '#fff',
                    }}
                  >
                    <svg
                      width="170"
                      height="170"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.4"
                      aria-hidden="true"
                      style={{ position: 'absolute', right: '-36px', bottom: '-44px', opacity: '.14' }}
                    >
                      <circle cx="9" cy="8" r="3"></circle>
                      <circle cx="17" cy="9" r="2.5"></circle>
                      <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"></path>
                      <path d="M15 14.5c3 0 6 2 6 5.5"></path>
                    </svg>
                    <div
                      style={{
                        flex: 'none',
                        width: '76px',
                        height: '76px',
                        borderRadius: '999px',
                        background: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 20px rgba(0,0,0,.18)',
                      }}
                    >
                      <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
                        <circle cx="13" cy="17" r="5" fill="#36C26A"></circle>
                        <circle cx="35" cy="17" r="5" fill="#2F6BFF"></circle>
                        <circle cx="24" cy="14" r="6" fill="#FF7A2F"></circle>
                        <path d="M4 36c0-6 4-10 9-10s9 4 9 10z" fill="#36C26A"></path>
                        <path d="M26 36c0-6 4-10 9-10s9 4 9 10z" fill="#2F6BFF"></path>
                        <path d="M13 38c0-7 5-12 11-12s11 5 11 12z" fill="#FF7A2F"></path>
                      </svg>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        alignItems: 'flex-start',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,.24)',
                          fontSize: '12px',
                          fontWeight: '700',
                        }}
                      >
                        {'Chama'}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                          fontWeight: '800',
                          fontSize: '21px',
                          letterSpacing: '-.4px',
                          lineHeight: '1.1',
                        }}
                      >
                        {'Save together'}
                      </span>
                      <span style={{ fontSize: '13px', opacity: '.92' }}>{'Pool money, withdraw by vote'}</span>
                      <button
                        className="press"
                        style={{
                          marginTop: '2px',
                          height: '34px',
                          padding: '0 14px',
                          border: '0',
                          borderRadius: '999px',
                          background: '#fff',
                          color: '#B53D0C',
                          font: "700 13px 'Plus Jakarta Sans Variable', sans-serif",
                        }}
                      >
                        {'Open →'}
                      </button>
                    </div>
                  </div>
                  <div
                    style={{
                      flex: 'none',
                      width: '350px',
                      height: '156px',
                      boxSizing: 'border-box',
                      borderRadius: '24px',
                      background: 'linear-gradient(135deg,#0B6E4F,#1FA36B 60%,#36C26A)',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '0 18px',
                      color: '#fff',
                    }}
                  >
                    <svg
                      width="170"
                      height="170"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.4"
                      aria-hidden="true"
                      style={{ position: 'absolute', right: '-36px', bottom: '-44px', opacity: '.14' }}
                    >
                      <rect x="7" y="2" width="10" height="20" rx="2"></rect>
                      <path d="M11 18h2"></path>
                    </svg>
                    <div
                      style={{
                        flex: 'none',
                        width: '76px',
                        height: '76px',
                        borderRadius: '999px',
                        background: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 20px rgba(0,0,0,.18)',
                      }}
                    >
                      <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
                        <rect x="13" y="5" width="22" height="38" rx="5" fill="#0B6E4F"></rect>
                        <rect x="16" y="10" width="16" height="24" rx="2" fill="#E6F8EE"></rect>
                        <circle cx="34" cy="32" r="9" fill="#FFC23F"></circle>
                        <path
                          d="M34 27v10M31 30h5a2 2 0 0 1 0 4h-4"
                          fill="none"
                          stroke="#7A4B00"
                          strokeWidth="2"
                          strokeLinecap="round"
                        ></path>
                      </svg>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        alignItems: 'flex-start',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,.22)',
                          fontSize: '12px',
                          fontWeight: '700',
                        }}
                      >
                        {'Any M-Pesa number'}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                          fontWeight: '800',
                          fontSize: '21px',
                          letterSpacing: '-.4px',
                          lineHeight: '1.1',
                        }}
                      >
                        {'Top up with M-Pesa'}
                      </span>
                      <span style={{ fontSize: '13px', opacity: '.92' }}>{'Arrives in about 15 seconds'}</span>
                      <button
                        className="press"
                        style={{
                          marginTop: '2px',
                          height: '34px',
                          padding: '0 14px',
                          border: '0',
                          borderRadius: '999px',
                          background: '#fff',
                          color: '#0B6E4F',
                          font: "700 13px 'Plus Jakarta Sans Variable', sans-serif",
                        }}
                      >
                        {'Open →'}
                      </button>
                    </div>
                  </div>
                  <div
                    style={{
                      flex: 'none',
                      width: '350px',
                      height: '156px',
                      boxSizing: 'border-box',
                      borderRadius: '24px',
                      background: 'linear-gradient(135deg,#4C2DB0,#7048E8 60%,#9775FA)',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '0 18px',
                      color: '#fff',
                    }}
                  >
                    <svg
                      width="170"
                      height="170"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.4"
                      aria-hidden="true"
                      style={{ position: 'absolute', right: '-36px', bottom: '-44px', opacity: '.14' }}
                    >
                      <circle cx="8" cy="15" r="4"></circle>
                      <path d="M11 12l9-9M17 6l3 3"></path>
                    </svg>
                    <div
                      style={{
                        flex: 'none',
                        width: '76px',
                        height: '76px',
                        borderRadius: '999px',
                        background: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 20px rgba(0,0,0,.18)',
                      }}
                    >
                      <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
                        <rect x="8" y="9" width="28" height="34" rx="3" fill="#EDE7FF"></rect>
                        <path
                          d="M14 18h16M14 24h12M14 30h9"
                          stroke="#9775FA"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        ></path>
                        <circle cx="34" cy="30" r="7" fill="none" stroke="#FFC23F" strokeWidth="4"></circle>
                        <path d="M38 34l6 6M41 37l2-2" stroke="#FFC23F" strokeWidth="4" strokeLinecap="round"></path>
                      </svg>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        alignItems: 'flex-start',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,.22)',
                          fontSize: '12px',
                          fontWeight: '700',
                        }}
                      >
                        {'Takes 1 minute'}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                          fontWeight: '800',
                          fontSize: '21px',
                          letterSpacing: '-.4px',
                          lineHeight: '1.1',
                        }}
                      >
                        {'Back up your key'}
                      </span>
                      <span style={{ fontSize: '13px', opacity: '.92' }}>{'Keep a paper copy, just in case'}</span>
                      <button
                        className="press"
                        style={{
                          marginTop: '2px',
                          height: '34px',
                          padding: '0 14px',
                          border: '0',
                          borderRadius: '999px',
                          background: '#fff',
                          color: '#4C2DB0',
                          font: "700 13px 'Plus Jakarta Sans Variable', sans-serif",
                        }}
                      >
                        {'Open →'}
                      </button>
                    </div>
                  </div>
                </div>{' '}
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '6px' }}>
                {v.dots.map((d, i) => (
                  <Fragment key={i}>
                    <button
                      onClick={d.go}
                      aria-label={d.label}
                      style={{
                        width: d.w,
                        height: '8px',
                        border: '0',
                        padding: '0',
                        borderRadius: '999px',
                        background: d.bg,
                        transition: 'width .3s',
                        cursor: 'pointer',
                      }}
                    ></button>
                  </Fragment>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h2 style={{ margin: '0', fontSize: '18px', fontWeight: '700' }}>{'Recent'}</h2>
                <a href="#" style={{ fontSize: '14px', fontWeight: '600', color: v.t.blue, textDecoration: 'none' }}>
                  {'See all'}
                </a>
              </div>
              <div style={{ background: v.t.surf, borderRadius: '20px', padding: '4px 16px', boxShadow: v.t.shadow }}>
                {' '}
                {v.pays.map((p, i) => (
                  <Fragment key={p.id}>
                    <div
                      className={p.cls}
                      style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0' }}
                    >
                      <span
                        style={{
                          flex: 'none',
                          width: '44px',
                          height: '44px',
                          borderRadius: '999px',
                          background: v.t.surf2,
                          color: p.fg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: '700',
                          fontSize: '16px',
                        }}
                      >
                        {p.i}
                      </span>
                      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '15px', fontWeight: '600' }}>{p.name}</span>
                        <span style={{ fontSize: '12.5px', color: v.t.ink2 }}>{p.sub}</span>
                      </div>
                      <span style={{ fontSize: '15px', fontWeight: '700', color: p.amtC }}>{p.amt}</span>
                    </div>
                  </Fragment>
                ))}{' '}
              </div>
            </div>
          </div>
          <nav
            className={v.glassCls}
            aria-label="Main"
            style={{
              position: 'absolute',
              left: '12px',
              right: '12px',
              bottom: '14px',
              height: '66px',
              padding: '0 4px',
              borderRadius: '999px',
              display: 'grid',
              gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
              alignItems: 'center',
            }}
          >
            <span
              className="tab-ind"
              aria-hidden="true"
              style={{ background: v.nav.ind, boxShadow: v.nav.indShadow, transform: v.nav.move }}
            ></span>
            {v.tabs.map((n, i) => (
              <Fragment key={i}>
                <a
                  href="#"
                  className={n.cls}
                  aria-label={n.label}
                  aria-current={n.current}
                  onClick={n.go}
                  style={{ color: n.color }}
                >
                  {' '}
                  <span className="tab-ic">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={n.shape} fill="currentColor" fillOpacity={n.fo}></path>
                      <path d={n.detail}></path>
                    </svg>
                    {n.dot && (
                      <>
                        <i className="tab-dot" style={{ boxShadow: `0 0 0 2px ${v.nav.ring}` }}></i>
                      </>
                    )}
                  </span>{' '}
                  <span className="tab-lb" style={{ fontWeight: n.weight }}>
                    {n.label}
                  </span>{' '}
                </a>
              </Fragment>
            ))}
          </nav>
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
                  <i className="isl-sp" style={{ '--a': '0deg', background: '#FFC23F' }}></i>
                  <i className="isl-sp" style={{ '--a': '45deg', background: '#2F6BFF' }}></i>
                  <i className="isl-sp" style={{ '--a': '90deg', background: '#FF5F3A' }}></i>
                  <i className="isl-sp" style={{ '--a': '135deg', background: '#39B94A' }}></i>
                  <i className="isl-sp" style={{ '--a': '180deg', background: '#FFC23F' }}></i>
                  <i className="isl-sp" style={{ '--a': '225deg', background: '#2F6BFF' }}></i>
                  <i className="isl-sp" style={{ '--a': '270deg', background: '#FF5F3A' }}></i>
                  <i className="isl-sp" style={{ '--a': '315deg', background: '#39B94A' }}></i>
                </span>{' '}
                <span className="isl-c">
                  <b>{'Copied to clipboard'}</b>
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

export default Home;
