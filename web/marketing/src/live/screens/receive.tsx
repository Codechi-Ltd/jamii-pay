// @ts-nocheck
// Generated from the Receive board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1);cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.94);transition-duration:.08s}
.seg-ind{position:absolute;top:4px;bottom:4px;left:4px;width:calc((100% - 8px) / 3);border-radius:999px;transition:transform .5s cubic-bezier(.34,1.56,.64,1)}
.seg-b{position:relative;z-index:1;height:40px;border:0;border-radius:999px;background:transparent;font:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:color .25s}
.tabIn{animation:tabIn .4s cubic-bezier(.2,.8,.2,1) both}
@keyframes tabIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.qrIn{animation:qrIn .45s cubic-bezier(.34,1.56,.64,1) both}
@keyframes qrIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}
.corner{position:absolute;width:26px;height:26px;border-color:var(--cc);border-style:solid;border-width:0;animation:corner 2.4s ease-in-out infinite}
.corner.tl{left:-10px;top:-10px;border-left-width:3px;border-top-width:3px;border-top-left-radius:14px}
.corner.tr{right:-10px;top:-10px;border-right-width:3px;border-top-width:3px;border-top-right-radius:14px}
.corner.bl{left:-10px;bottom:-10px;border-left-width:3px;border-bottom-width:3px;border-bottom-left-radius:14px}
.corner.br{right:-10px;bottom:-10px;border-right-width:3px;border-bottom-width:3px;border-bottom-right-radius:14px}
@keyframes corner{0%,100%{opacity:.55}50%{opacity:1}}
.chip{flex:none;height:38px;padding:0 16px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:background .25s,color .25s,transform .45s cubic-bezier(.34,1.56,.64,1)}
.chip:active{transform:scale(.92);transition-duration:.08s}
.ring{width:16px;height:16px;border-radius:999px;border:2px solid currentColor;border-right-color:transparent;animation:spin .8s linear infinite;box-sizing:border-box}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes dim{from{opacity:0}to{opacity:1}}
@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}
.dim{animation:dim .25s ease both}
.sheet{animation:sheetUp .5s cubic-bezier(.34,1.25,.64,1) both}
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
@media (prefers-reduced-motion:reduce){.tabIn,.qrIn,.corner,.dim,.sheet{animation:none}.seg-ind{transition:none}}`;

class Receive extends Board {
  componentWillUnmount() {
    clearTimeout(this.tA);
    clearTimeout(this.tB);
    clearTimeout(this.tC);
    clearTimeout(this.sh);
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
          line2: '#D5D8E0',
          action: '#1F5BD8',
          green: '#12803F',
          btn: 'rgba(11,11,15,.03)',
          btnLine: 'rgba(11,22,48,.1)',
          segInd: '#0B0B0F',
          segShadow: 'none',
          corner: 'rgba(31,91,216,.55)',
          scrim: 'rgba(11,11,15,.35)',
          shadow: '0 1px 2px rgba(11,22,48,.06), 0 8px 24px rgba(11,22,48,.05)',
          glow: 'radial-gradient(90% 50% at 100% 0%, rgba(47,107,255,.10) 0%, rgba(47,107,255,0) 60%), radial-gradient(70% 40% at 0% 0%, rgba(255,122,47,.08) 0%, rgba(255,122,47,0) 60%)',
        }
      : {
          bg: '#000000',
          surf: '#121214',
          surf2: '#1C1C20',
          ink: '#F5F5F7',
          ink2: '#A9A9B4',
          ink3: '#8B8B96',
          line: 'rgba(255,255,255,.08)',
          line2: '#3C3C44',
          action: '#2F6BFF',
          green: '#5FDB8E',
          btn: 'rgba(255,255,255,.05)',
          btnLine: 'rgba(255,255,255,.1)',
          segInd: '#F5F5F7',
          segShadow: 'none',
          corner: 'rgba(127,166,255,.7)',
          scrim: 'rgba(0,0,0,.7)',
          shadow: 'none',
          glow: 'radial-gradient(90% 50% at 100% 0%, rgba(47,107,255,.22) 0%, rgba(47,107,255,0) 60%), radial-gradient(70% 40% at 0% 0%, rgba(255,122,47,.14) 0%, rgba(255,122,47,0) 60%)',
        };
    const tab = st.tab || 0;
    const amt = st.amt || 0; // 0 = any amount
    const qc = st.qc || 0;
    const A = [0, 5, 10, 20, 50];
    const N = 25;
    let d = '';
    const finder = (x, y) => {
      for (const [ox, oy] of [
        [0, 0],
        [N - 7, 0],
        [0, N - 7],
      ]) {
        const a = x - ox,
          b = y - oy;
        if (a >= 0 && a < 7 && b >= 0 && b < 7)
          return { hit: true, on: a === 0 || a === 6 || b === 0 || b === 6 || (a >= 2 && a <= 4 && b >= 2 && b <= 4) };
      }
      return { hit: false };
    };
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const f = finder(x, y);
        const on = f.hit ? f.on : (((x * 7 + y * 13 + x * y + amt * 37) * 2654435761) >>> 0) % 7 < 3;
        const quiet = x > 9 && x < 15 && y > 9 && y < 15;
        const sep =
          !f.hit &&
          ((x === 7 && (y < 8 || y > N - 9)) ||
            (y === 7 && (x < 8 || x > N - 9)) ||
            (x === N - 8 && y < 8) ||
            (y === N - 8 && x < 8));
        if (on && !quiet && !sep) d += 'M' + x + ' ' + y + 'h1v1h-1z';
      }
    const fmt = v => '$' + v.toFixed(2);
    const preparing = !!st.prep;
    const inactive = light ? '#626775' : '#8B8B96';
    const activeFg = light ? '#FFFFFF' : '#000000';
    const addr = '0x43ff 2046 3EB5 A3Bc D1dd 4D93 7F8C d151 666B 69BD'.split(' ');
    return {
      t,
      toast,
      tabs: ['JamiiPay', 'M-Pesa', 'Crypto'].map((l, i) => ({
        label: l,
        sel: String(i === tab),
        fg: i === tab ? activeFg : inactive,
        go: () => this.setState({ tab: i }),
      })),
      segMove: 'translateX(' + tab * 100 + '%)',
      isJ: tab === 0,
      isM: tab === 1,
      isC: tab === 2,
      qr: d,
      qrA: qc % 2 === 0,
      qrB: qc % 2 === 1,
      qrAria: amt ? 'QR code to pay amina7 ' + fmt(amt) : 'QR code to pay amina7',
      badge: amt ? 'Asking ' + fmt(amt) : 'Any amount',
      badgeBg: amt ? t.action : t.surf2,
      badgeFg: amt ? '#FFFFFF' : t.ink2,
      amounts: A.map(v => ({
        label: v ? '$' + v : 'Any amount',
        sel: String(v === amt),
        bg: v === amt ? t.ink : 'transparent',
        fg: v === amt ? t.bg : t.ink,
        line: v === amt ? t.ink : t.btnLine,
        go: () => {
          if (v !== amt) this.setState({ amt: v, qc: qc + 1 });
        },
      })),
      scanLine: amt
        ? 'Scan with JamiiPay to pay ' + fmt(amt) + ', or pay any amount by M-Pesa.'
        : 'Scan with JamiiPay to pay any amount, or pay by M-Pesa.',
      copyName: () => copyDo('amina7'),
      copyAddr: () => copyDo('0x43ff…69BD'),
      mpesa: [
        {
          label: 'Paybill',
          value: '4 088 990',
          font: "'Plus Jakarta Sans Variable', sans-serif",
          ls: '1px',
          sep: '1px solid transparent',
          go: () => copyDo('4 088 990'),
        },
        {
          label: 'Account',
          value: 'amina7',
          font: "'JetBrains Mono', monospace",
          ls: '.5px',
          sep: '1px solid ' + t.line,
          go: () => copyDo('amina7'),
        },
      ],
      steps: [
        ['1', 'M-Pesa → Lipa na M-Pesa → Paybill'],
        ['2', 'Business number 4 088 990'],
        ['3', 'Account number amina7'],
        ['4', 'Amount, then their M-Pesa PIN'],
      ].map(x => ({ n: x[0], text: x[1] })),
      addr: addr.map((v, i) => ({ v, c: i === 0 || i === addr.length - 1 ? t.ink : t.ink2 })),
      preparing,
      notPreparing: !preparing,
      shareLabel: preparing ? 'Preparing…' : 'Share these details',
      share: () => {
        if (preparing) return;
        this.setState({ prep: true });
        this.sh = setTimeout(() => this.setState({ prep: false, sheet: true }), 900);
      },
      sheetOpen: !!st.sheet,
      closeSheet: () => this.setState({ sheet: false }),
      sheetAmt: amt ? ', asking for ' + fmt(amt) : '',
      targets: [
        {
          label: 'WhatsApp',
          bg: '#25D366',
          fg: '#FFFFFF',
          d: 'M4 20l1.3-3.9A8 8 0 1 1 8 19zM9 9.5c.5 2 2 3.6 4 4.5l1.2-1.2 2 1-.4 1.6c-3.4.4-7.6-3.6-7.3-7.1l1.6-.4 1 2z',
        },
        { label: 'Messages', bg: t.action, fg: '#FFFFFF', d: 'M4 5h16v11H8l-4 4z' },
        { label: 'Save image', bg: t.surf2, fg: t.ink, d: 'M12 4v11M7 10l5 5 5-5M5 20h14' },
        { label: 'More', bg: t.surf2, fg: t.ink, d: 'M6 12h.01M12 12h.01M18 12h.01' },
      ],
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
            <span style={{ fontSize: '16px', fontWeight: '700' }}>{'Receive money'}</span>
            <span style={{ width: '44px' }}></span>
          </div>
          <div
            className="scr"
            style={{
              flex: '1',
              overflow: 'auto',
              padding: '10px 20px 22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div
              role="tablist"
              aria-label="How they pay you"
              style={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                padding: '4px',
                borderRadius: '999px',
                background: v.t.surf,
              }}
            >
              <span
                className="seg-ind"
                aria-hidden="true"
                style={{ background: v.t.segInd, boxShadow: v.t.segShadow, transform: v.segMove }}
              ></span>
              {v.tabs.map((b, i) => (
                <Fragment key={i}>
                  <button className="seg-b" role="tab" aria-selected={b.sel} onClick={b.go} style={{ color: b.fg }}>
                    {b.label}
                  </button>
                </Fragment>
              ))}
            </div>
            {v.isJ && (
              <>
                <div className="tabIn" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <section
                    aria-label="Your pay card"
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: '28px',
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      padding: '18px 20px 20px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '16px',
                    }}
                  >
                    <div
                      aria-hidden="true"
                      style={{ position: 'absolute', inset: '0', background: v.t.glow, pointerEvents: 'none' }}
                    ></div>
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                      }}
                    >
                      <img src="/logo-128.png" alt="" style={{ width: '34px', height: '34px', borderRadius: '10px' }} />
                      <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '12px', color: v.t.ink3 }}>{'Pay with JamiiPay'}</span>
                        <b style={{ fontSize: '16px' }}>{'Amina'}</b>
                      </span>
                      <span
                        className="qrIn"
                        style={{
                          padding: '6px 12px',
                          borderRadius: '999px',
                          background: v.badgeBg,
                          color: v.badgeFg,
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        {v.badge}
                      </span>
                    </div>
                    <div style={{ position: 'relative', '--cc': v.t.corner }}>
                      {' '}
                      <span className="corner tl" aria-hidden="true"></span>
                      <span className="corner tr" aria-hidden="true"></span>
                      <span className="corner bl" aria-hidden="true"></span>
                      <span className="corner br" aria-hidden="true"></span>{' '}
                      <div
                        style={{
                          position: 'relative',
                          width: '212px',
                          height: '212px',
                          boxSizing: 'border-box',
                          padding: '12px',
                          borderRadius: '22px',
                          background: '#FFFFFF',
                        }}
                      >
                        {' '}
                        {v.qrA && (
                          <>
                            <svg
                              className="qrIn"
                              width="188"
                              height="188"
                              viewBox="0 0 25 25"
                              shapeRendering="crispEdges"
                              role="img"
                              aria-label={v.qrAria}
                            >
                              <path d={v.qr} fill="#0B0B0F"></path>
                            </svg>
                          </>
                        )}{' '}
                        {v.qrB && (
                          <>
                            <svg
                              className="qrIn"
                              width="188"
                              height="188"
                              viewBox="0 0 25 25"
                              shapeRendering="crispEdges"
                              role="img"
                              aria-label={v.qrAria}
                            >
                              <path d={v.qr} fill="#0B0B0F"></path>
                            </svg>
                          </>
                        )}{' '}
                        <img
                          src="/logo-128.png"
                          alt=""
                          style={{
                            position: 'absolute',
                            left: '50%',
                            top: '50%',
                            width: '42px',
                            height: '42px',
                            margin: '-21px 0 0 -21px',
                            borderRadius: '11px',
                            border: '4px solid #fff',
                          }}
                        />{' '}
                      </div>{' '}
                    </div>
                    <button
                      className="press"
                      onClick={v.copyName}
                      aria-label="Copy payment name amina7"
                      style={{
                        position: 'relative',
                        height: '46px',
                        padding: '0 10px 0 18px',
                        borderRadius: '999px',
                        border: `1px solid ${v.t.btnLine}`,
                        background: v.t.btn,
                        color: v.t.ink,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: '700',
                        fontSize: '20px',
                        letterSpacing: '.5px',
                      }}
                    >
                      {'amina'}
                      <span style={{ color: v.t.green }}>{'7'}</span>
                      <span
                        style={{
                          width: '30px',
                          height: '30px',
                          borderRadius: '999px',
                          background: v.t.surf2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 9h11v11H9zM5 15H4V4h11v1"></path>
                        </svg>
                      </span>
                    </button>
                    <span style={{ position: 'relative', marginTop: '-6px', fontSize: '13px', color: v.t.ink3 }}>
                      {'Say it: "a · m · i · n · a · seven"'}
                    </span>
                  </section>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '600', color: v.t.ink3 }}>
                      {'Ask for an amount '}
                      <span style={{ fontWeight: '500' }}>{'(optional)'}</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Amount to ask for"
                      style={{ display: 'flex', gap: '8px', overflowX: 'auto', margin: '0 -20px', padding: '0 20px' }}
                    >
                      {v.amounts.map((a, i) => (
                        <Fragment key={i}>
                          <button
                            className="chip"
                            role="radio"
                            aria-checked={a.sel}
                            onClick={a.go}
                            style={{ border: `1px solid ${a.line}`, background: a.bg, color: a.fg }}
                          >
                            {a.label}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <span style={{ fontSize: '12.5px', lineHeight: '1.45', color: v.t.ink3 }}>{v.scanLine}</span>
                  </div>
                  <button
                    className="press"
                    onClick={v.share}
                    style={{
                      height: '56px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.t.action,
                      color: '#FFFFFF',
                      font: 'inherit',
                      fontSize: '16px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                    }}
                  >
                    {v.preparing && (
                      <>
                        <span className="ring" aria-hidden="true"></span>
                      </>
                    )}
                    {v.notPreparing && (
                      <>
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
                          <path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>
                        </svg>
                      </>
                    )}
                    {v.shareLabel}
                  </button>
                </div>
              </>
            )}
            {v.isM && (
              <>
                <div className="tabIn" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <p
                    style={{
                      margin: '0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '14px',
                      lineHeight: '1.45',
                      color: v.t.ink2,
                    }}
                  >
                    <svg
                      style={{ flex: 'none' }}
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={v.t.green}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                    {"They don't need JamiiPay. Anyone on M-Pesa can pay this."}
                  </p>
                  <section
                    style={{ borderRadius: '24px', background: v.t.surf, boxShadow: v.t.shadow, overflow: 'hidden' }}
                  >
                    {' '}
                    {v.mpesa.map((m, i) => (
                      <Fragment key={i}>
                        {' '}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '16px 16px 16px 20px',
                            borderTop: m.sep,
                          }}
                        >
                          <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <span style={{ fontSize: '13px', color: v.t.ink3 }}>{m.label}</span>
                            <span
                              style={{ fontFamily: m.font, fontSize: '26px', fontWeight: '800', letterSpacing: m.ls }}
                            >
                              {m.value}
                            </span>
                          </div>
                          <button
                            className="press"
                            onClick={m.go}
                            aria-label={`Copy ${m.label}`}
                            style={{
                              height: '40px',
                              padding: '0 14px',
                              borderRadius: '999px',
                              border: '0',
                              background: v.t.surf2,
                              color: v.t.ink,
                              font: 'inherit',
                              fontSize: '13px',
                              fontWeight: '700',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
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
                              <path d="M9 9h11v11H9zM5 15H4V4h11v1"></path>
                            </svg>
                            {'Copy'}
                          </button>
                        </div>{' '}
                      </Fragment>
                    ))}{' '}
                  </section>
                  <section
                    aria-label="How they pay"
                    style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '0 4px' }}
                  >
                    <span style={{ fontSize: '13px', fontWeight: '600', color: v.t.ink3 }}>{'How they pay you'}</span>
                    {v.steps.map((s, i) => (
                      <Fragment key={i}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            fontSize: '14px',
                            color: v.t.ink2,
                          }}
                        >
                          <span
                            style={{
                              flex: 'none',
                              width: '26px',
                              height: '26px',
                              borderRadius: '999px',
                              background: v.t.surf2,
                              color: v.t.ink,
                              fontSize: '12px',
                              fontWeight: '800',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {s.n}
                          </span>
                          <span>{s.text}</span>
                        </div>
                      </Fragment>
                    ))}
                  </section>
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
                    {'Prompt their phone to pay'}
                  </button>
                  <button
                    className="press"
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
                    {'Top up with card'}
                  </button>
                </div>
              </>
            )}
            {v.isC && (
              <>
                <div className="tabIn" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <section
                    style={{
                      borderRadius: '24px',
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <span
                        style={{
                          padding: '7px 12px',
                          borderRadius: '999px',
                          background: v.t.surf2,
                          fontSize: '13px',
                          color: v.t.ink2,
                        }}
                      >
                        {'Network '}
                        <b style={{ color: v.t.ink }}>{'Base'}</b>
                      </span>
                      <span
                        style={{
                          padding: '7px 12px',
                          borderRadius: '999px',
                          background: v.t.surf2,
                          fontSize: '13px',
                          color: v.t.ink2,
                        }}
                      >
                        {'Coin '}
                        <b style={{ color: v.t.ink }}>{'USDC'}</b>
                      </span>
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(5, auto)',
                        justifyContent: 'start',
                        gap: '6px 12px',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: '700',
                        fontSize: '17px',
                      }}
                    >
                      {v.addr.map((g, i) => (
                        <Fragment key={i}>
                          <span style={{ color: g.c }}>{g.v}</span>
                        </Fragment>
                      ))}
                    </div>
                    <button
                      className="press"
                      onClick={v.copyAddr}
                      style={{
                        height: '48px',
                        borderRadius: '999px',
                        border: '0',
                        background: v.t.surf2,
                        color: v.t.ink,
                        font: 'inherit',
                        fontSize: '14px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                      }}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M9 9h11v11H9zM5 15H4V4h11v1"></path>
                      </svg>
                      {'Copy address'}
                    </button>
                  </section>
                  <p
                    style={{
                      margin: '0',
                      display: 'flex',
                      gap: '10px',
                      fontSize: '13.5px',
                      lineHeight: '1.5',
                      color: v.t.ink2,
                    }}
                  >
                    <svg
                      style={{ flex: 'none', marginTop: '1px' }}
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={v.t.ink}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v5M12 16h.01"></path>
                    </svg>
                    <span>
                      <b style={{ color: v.t.ink }}>{'Only send USDC on Base here.'}</b>
                      {" Other coins can't be recovered."}
                    </span>
                  </p>
                  <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.5', color: v.t.ink3 }}>
                    {'Not sure what this is? Use the JamiiPay or M-Pesa tab.'}
                  </p>
                </div>
              </>
            )}
          </div>
          {v.sheetOpen && (
            <>
              <div
                className="dim"
                style={{
                  position: 'absolute',
                  inset: '0',
                  zIndex: '40',
                  background: v.t.scrim,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                }}
              >
                <button
                  aria-label="Close"
                  onClick={v.closeSheet}
                  style={{ flex: '1', border: '0', background: 'transparent', cursor: 'pointer' }}
                ></button>
                <div
                  className="sheet"
                  role="dialog"
                  aria-label="Share your pay card"
                  style={{
                    background: v.t.surf,
                    borderRadius: '28px 28px 0 0',
                    padding: '12px 20px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '18px',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      alignSelf: 'center',
                      width: '40px',
                      height: '5px',
                      borderRadius: '999px',
                      background: v.t.line2,
                    }}
                  ></span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div
                      style={{
                        flex: 'none',
                        width: '74px',
                        height: '96px',
                        borderRadius: '14px',
                        background: v.t.bg,
                        border: `1px solid ${v.t.line}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                      }}
                    >
                      <span
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '8px',
                          background: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg width="36" height="36" viewBox="0 0 25 25" shapeRendering="crispEdges" aria-hidden="true">
                          <path d={v.qr} fill="#0B0B0F"></path>
                        </svg>
                      </span>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', fontSize: '8px' }}>
                        {'amina7'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <b style={{ fontSize: '17px' }}>{'Your pay card is ready'}</b>
                      <span style={{ fontSize: '13.5px', lineHeight: '1.45', color: v.t.ink2 }}>
                        {'A picture with your QR, payment name and M-Pesa details'}
                        {v.sheetAmt}
                        {'.'}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                    {v.targets.map((x, i) => (
                      <Fragment key={i}>
                        <button
                          className="press"
                          onClick={v.closeSheet}
                          style={{
                            border: '0',
                            background: 'transparent',
                            color: v.t.ink,
                            font: 'inherit',
                            fontSize: '12px',
                            fontWeight: '600',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '8px',
                          }}
                        >
                          <span
                            style={{
                              width: '54px',
                              height: '54px',
                              borderRadius: '16px',
                              background: x.bg,
                              color: x.fg,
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
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d={x.d}></path>
                            </svg>
                          </span>
                          {x.label}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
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

export default Receive;
