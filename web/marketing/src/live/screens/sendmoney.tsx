// @ts-nocheck
// Generated from the SendMoney board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1);cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.94);transition-duration:.08s}
.rc{display:flex;flex-direction:column;align-items:center;gap:6px;width:58px;border:0;background:transparent;font:inherit;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.34,1.56,.64,1)}
.rc:active{transform:scale(.9);transition-duration:.08s}
.av{width:52px;height:52px;border-radius:999px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;transition:box-shadow .3s}
.chipIn{animation:chipIn .5s cubic-bezier(.34,1.56,.64,1) both}
@keyframes chipIn{from{opacity:0;transform:scale(.92) translateY(4px)}to{opacity:1;transform:none}}
.amt{transition:color .25s}
.bump{animation:bump .28s cubic-bezier(.34,1.56,.64,1) both}
@keyframes bump{0%{transform:scale(.94)}100%{transform:scale(1)}}
.shake{animation:shake .45s cubic-bezier(.36,.07,.19,.97) both}
@keyframes shake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}
.key{height:50px;border:0;border-radius:16px;background:transparent;font:inherit;font-size:26px;font-weight:500;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .4s cubic-bezier(.34,1.56,.64,1),background .2s;-webkit-tap-highlight-color:transparent}
.key:active{transform:scale(.88);background:var(--kp);transition-duration:.05s}
.hold{position:relative;overflow:hidden;width:100%;height:60px;border-radius:999px;border:0;font:inherit;font-size:16px;font-weight:700;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none;transition:transform .45s cubic-bezier(.34,1.56,.64,1)}
.hold .fill{position:absolute;left:0;top:0;bottom:0;width:0;transition:width .3s ease-out}
.hold.holding{transform:scale(.97)}
.hold.holding .fill{width:100%;transition:width 1.2s linear}
.hold.done .fill{width:100%;transition:none}
.hold span.lb{position:relative;display:flex;align-items:center;justify-content:center;gap:8px}
.msg{animation:msg .3s ease both}
@keyframes msg{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:none}}
.hold.holding.tkA{animation:tkA .18s ease-out}.hold.holding.tkB{animation:tkB .18s ease-out}@keyframes tkA{50%{transform:scale(.95)}}@keyframes tkB{50%{transform:scale(.95)}}.burst{position:absolute;left:20px;right:20px;bottom:18px;height:60px;border-radius:999px;border:2px solid #36C26A;pointer-events:none;animation:burst .75s cubic-bezier(.2,.8,.2,1) both}@keyframes burst{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(1.12,1.7)}}
@media (prefers-reduced-motion:reduce){.hold.holding.tkA,.hold.holding.tkB,.burst{animation:none}.chipIn,.bump,.shake,.msg{animation:none}.hold.holding .fill{transition:width 1.2s linear}}`;

class SendMoney extends Board {
  componentWillUnmount() {
    clearTimeout(this.h);
    clearTimeout(this.r);
    (this.ticks || []).forEach(clearTimeout);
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
          line: '#E6E8EE',
          action: '#1F5BD8',
          actionDeep: '#163F99',
          focus: 'rgba(31,91,216,.14)',
          green: '#12803F',
          coral: '#D93A35',
          btn: 'rgba(255,255,255,.75)',
          btnLine: 'rgba(11,22,48,.08)',
          keyPress: 'rgba(11,11,15,.06)',
          off: '#E3E6EC',
          offInk: '#9297A3',
        }
      : {
          bg: '#000000',
          surf: '#121214',
          surf2: '#1C1C20',
          ink: '#F5F5F7',
          ink2: '#A9A9B4',
          ink3: '#8B8B96',
          line: 'rgba(255,255,255,.08)',
          action: '#2F6BFF',
          actionDeep: '#1A47C2',
          focus: 'rgba(47,107,255,.22)',
          green: '#5FDB8E',
          coral: '#F0524D',
          btn: 'rgba(255,255,255,.07)',
          btnLine: 'rgba(255,255,255,.1)',
          keyPress: 'rgba(255,255,255,.08)',
          off: '#1C1C20',
          offInk: '#5C5C66',
        };
    const BAL = 1240.5,
      FEE = 0.04;
    const P = [
      ['Y', 'Yusuf', 'yusuf4', '2'],
      ['J', 'James', 'jkl4h', 'k'],
      ['W', 'Wanjiku', 'wanjiku', '5'],
      ['O', 'Otieno', 'otieno1', '9'],
      ['F', 'Fatuma', 'fatuma', '3'],
    ];
    const who = st.who != null ? st.who : -1;
    const raw = st.raw || '';
    const amount = parseFloat(raw || '0') || 0;
    const over = amount > BAL;
    const can = who >= 0 && amount > 0 && !over;
    const phase = st.phase || 'idle'; // idle | holding | done
    const mc = st.mc || 0;
    const type = k => {
      if (phase === 'done') return;
      let n = raw;
      if (k === 'del') n = raw.slice(0, -1);
      else if (k === '.') {
        if (!raw.includes('.')) n = (raw || '0') + '.';
      } else {
        if (raw.includes('.') && raw.split('.')[1].length >= 2) return;
        if (raw === '0') n = k;
        else n = raw + k;
        if (n.replace('.', '').length > 7) return;
      }
      const nOver = (parseFloat(n || '0') || 0) > BAL;
      this.setState({ raw: n, bump: (st.bump || 0) + 1, mc: nOver !== over ? mc + 1 : mc });
    };
    const fmt = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const buzz = p => {};
    const start = e => {
      if (!can || phase !== 'idle') return;
      this.down = true;
      buzz(8);
      this.setState({ phase: 'holding', tk: 0 });
      this.ticks = [300, 600, 900].map((ms, n) =>
        setTimeout(() => {
          buzz(6);
          this.setState({ tk: n + 1 });
        }, ms),
      );
      this.h = setTimeout(() => {
        buzz([16, 60, 26]);
        this.setState({ phase: 'done' });
        this.r = setTimeout(() => this.setState({ phase: 'idle', raw: '', who: -1 }), 2200);
      }, 1200);
    };
    const end = () => {
      if ((this.state || {}).phase === 'holding') {
        clearTimeout(this.h);
        (this.ticks || []).forEach(clearTimeout);
        buzz(5);
        this.setState({ phase: 'idle' });
      }
    };
    const shown = raw === '' ? '0' : raw;
    const amtSize = shown.length > 6 ? '54px' : '68px';
    const sub = over ? 'More than your ' + fmt(BAL) + ' balance. Lower the amount to continue.' : 'Balance ' + fmt(BAL);
    return {
      t,
      noTo: who < 0,
      hasTo: who >= 0,
      to:
        who >= 0
          ? { i: P[who][0], name: P[who][1], base: P[who][2], check: P[who][3] }
          : { i: '', name: '', base: '', check: '' },
      clearTo: () => this.setState({ who: -1 }),
      people: P.map((x, k) => ({
        i: x[0],
        name: x[1],
        sel: String(k === who),
        fg: k === who ? t.ink : t.ink2,
        ring: k === who ? '0 0 0 2.5px ' + t.bg + ', 0 0 0 5px ' + t.action : 'none',
        go: () => this.setState({ who: k }),
      })),
      amtText: shown,
      amtSize,
      amtColor: over ? t.coral : raw === '' ? t.ink3 : t.ink,
      amtCls: over ? (mc % 2 ? 'shake' : 'shake') : (st.bump || 0) % 2 ? 'bump' : '',
      sub,
      subColor: over ? t.coral : t.ink3,
      msgA: mc % 2 === 0,
      msgB: mc % 2 === 1,
      receive: fmt(Math.max(0, amount - FEE)),
      keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map(k => ({
        label: k,
        isTxt: k !== 'del',
        isDel: k === 'del',
        go: () => type(k),
      })),
      disabled: String(!can),
      burst: phase === 'done',
      holdCls:
        phase === 'holding'
          ? 'hold holding ' + ((st.tk || 0) % 2 ? 'tkA' : 'tkB')
          : phase === 'done'
            ? 'hold done'
            : 'hold',
      holdBg: can || phase !== 'idle' ? t.action : t.off,
      holdFg: can || phase !== 'idle' ? '#FFFFFF' : t.offInk,
      fillBg: phase === 'done' ? '#36C26A' : t.actionDeep,
      holdIcon:
        phase === 'done'
          ? 'M5 12.5l4.5 4.5L19 7.5'
          : 'M12 11V7a2 2 0 0 0-4 0v8l-2-2a1.5 1.5 0 0 0-2 2l4 4.5a4 4 0 0 0 3 1.5h4a4 4 0 0 0 4-4v-4a2 2 0 0 0-4 0M12 11v-1a2 2 0 0 1 4 0v1',
      holdLabel:
        phase === 'holding'
          ? 'Keep holding…'
          : phase === 'done'
            ? 'Sending…'
            : can
              ? 'Hold to send ' + fmt(amount)
              : who < 0
                ? 'Choose who to send to'
                : 'Enter an amount',
      holdStart: start,
      holdEnd: end,
      holdClick: () => {
        if (this.down) {
          this.down = false;
          return;
        }
        start();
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
            style={{
              flex: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '4px 12px 0',
            }}
          >
            <button
              className="press"
              aria-label="Back"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '999px',
                border: '0',
                background: 'transparent',
                color: v.t.ink,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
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
            </button>
            <span style={{ fontSize: '16px', fontWeight: '700' }}>{'Send money'}</span>
            <button
              className="press"
              aria-label="Scan a QR code"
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
                width="19"
                height="19"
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
          </div>
          <div style={{ flex: 'none', padding: '8px 20px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {v.noTo && (
              <>
                <div
                  style={{
                    height: '58px',
                    boxSizing: 'border-box',
                    borderRadius: '18px',
                    background: v.t.surf,
                    border: `1.5px solid ${v.t.action}`,
                    boxShadow: `0 0 0 4px ${v.t.focus}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '0 16px',
                  }}
                >
                  <span style={{ fontSize: '14px', color: v.t.ink3, fontWeight: '600' }}>{'To'}</span>
                  <span
                    style={{
                      flex: '1',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: '700',
                      fontSize: '15px',
                      color: v.t.ink3,
                    }}
                  >
                    {'their payment name'}
                  </span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={v.t.ink3}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5"></path>
                  </svg>
                </div>
              </>
            )}
            {v.hasTo && (
              <>
                <div
                  className="chipIn"
                  style={{
                    height: '58px',
                    boxSizing: 'border-box',
                    borderRadius: '18px',
                    background: v.t.surf,
                    border: `1.5px solid ${v.t.line}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '0 8px 0 10px',
                  }}
                >
                  <span
                    className="av"
                    style={{ width: '40px', height: '40px', fontSize: '15px', background: v.t.surf2, color: v.t.ink }}
                  >
                    {v.to.i}
                  </span>
                  <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '1px' }}>
                    <span
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px', fontWeight: '700' }}
                    >
                      {v.to.name}
                      <svg width="15" height="15" viewBox="0 0 24 24" aria-label="On JamiiPay">
                        <path
                          d="M12 2l2.4 1.8 3-.2.9 2.9 2.5 1.7-1 2.8 1 2.8-2.5 1.7-.9 2.9-3-.2L12 22l-2.4-1.8-3 .2-.9-2.9L3.2 15.8l1-2.8-1-2.8 2.5-1.7.9-2.9 3 .2z"
                          fill={v.t.action}
                        ></path>
                        <path
                          d="M8.5 12.2l2.3 2.3 4.7-4.8"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </span>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: '700',
                        fontSize: '12.5px',
                        color: v.t.ink3,
                      }}
                    >
                      {v.to.base}
                      <span style={{ color: v.t.green }}>{v.to.check}</span>
                    </span>
                  </span>
                  <button
                    className="press"
                    onClick={v.clearTo}
                    aria-label="Change who you're sending to"
                    style={{
                      height: '36px',
                      padding: '0 12px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.t.surf2,
                      color: v.t.ink,
                      font: 'inherit',
                      fontSize: '13px',
                      fontWeight: '700',
                    }}
                  >
                    {'Change'}
                  </button>
                </div>
              </>
            )}
            <div
              role="listbox"
              aria-label="Recent people"
              style={{ display: 'flex', gap: '12px', overflowX: 'auto', margin: '0 -20px', padding: '7px 20px 2px' }}
            >
              {v.people.map((p, i) => (
                <Fragment key={i}>
                  <button className="rc" role="option" aria-selected={p.sel} onClick={p.go}>
                    {' '}
                    <span className="av" style={{ background: v.t.surf2, color: v.t.ink, boxShadow: p.ring }}>
                      {p.i}
                    </span>{' '}
                    <span style={{ fontSize: '12px', fontWeight: '600', color: p.fg }}>{p.name}</span>{' '}
                  </button>
                </Fragment>
              ))}
            </div>
            <p
              style={{
                margin: '0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12.5px',
                lineHeight: '1.4',
                color: v.t.ink3,
              }}
            >
              <svg
                style={{ flex: 'none' }}
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8h.01M11 12h1v4h1"></path>
              </svg>
              {"Check this is the right person. Payments can't be reversed."}
            </p>
          </div>
          <div
            style={{
              flex: '1',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '0 20px',
            }}
          >
            <div
              className={v.amtCls}
              aria-live="polite"
              style={{ display: 'flex', alignItems: 'flex-start', color: v.amtColor }}
            >
              <span
                className="amt"
                style={{
                  fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                  fontWeight: '800',
                  fontSize: '30px',
                  marginTop: '10px',
                }}
              >
                {'$'}
              </span>
              <span
                className="amt"
                style={{
                  fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                  fontWeight: '800',
                  fontSize: v.amtSize,
                  letterSpacing: '-2px',
                  lineHeight: '1',
                }}
              >
                {v.amtText}
              </span>
            </div>
            {v.msgA && (
              <>
                <span className="msg" style={{ fontSize: '13px', textAlign: 'center', color: v.subColor }}>
                  {v.sub}
                </span>
              </>
            )}
            {v.msgB && (
              <>
                <span className="msg" style={{ fontSize: '13px', textAlign: 'center', color: v.subColor }}>
                  {v.sub}
                </span>
              </>
            )}
          </div>
          <div style={{ flex: 'none', padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '11px 14px',
                borderRadius: '16px',
                background: v.t.surf,
                fontSize: '13px',
              }}
            >
              <span style={{ color: v.t.ink2 }}>
                {'They receive '}
                <b style={{ color: v.t.ink }}>{v.receive}</b>
              </span>
              <span style={{ color: v.t.ink3 }}>{'Fee $0.04 · ~15 sec'}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px', '--kp': v.t.keyPress }}>
              {v.keys.map((k, i) => (
                <Fragment key={i}>
                  {k.isTxt && (
                    <>
                      <button className="key" onClick={k.go} style={{ color: v.t.ink }}>
                        {k.label}
                      </button>
                    </>
                  )}
                  {k.isDel && (
                    <>
                      <button className="key" onClick={k.go} aria-label="Delete" style={{ color: v.t.ink }}>
                        <svg
                          width="26"
                          height="26"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1zM17 9l-6 6M11 9l6 6"></path>
                        </svg>
                      </button>
                    </>
                  )}
                </Fragment>
              ))}
            </div>
            <button
              className={v.holdCls}
              onPointerDown={v.holdStart}
              onPointerUp={v.holdEnd}
              onPointerLeave={v.holdEnd}
              onClick={v.holdClick}
              aria-disabled={v.disabled}
              style={{ background: v.holdBg, color: v.holdFg, marginBottom: '18px' }}
            >
              {' '}
              <span className="fill" aria-hidden="true" style={{ background: v.fillBg }}></span>{' '}
              <span className="lb">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={v.holdIcon}></path>
                </svg>
                {v.holdLabel}
              </span>{' '}
            </button>
            {v.burst && (
              <>
                <span className="burst" aria-hidden="true"></span>
              </>
            )}
          </div>
        </div>
      </>
    );
  }
}

export default SendMoney;
