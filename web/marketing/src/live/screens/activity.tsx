// @ts-nocheck
// Generated from the Activity board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.glass{background:rgba(30,30,34,.55);backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);border:1px solid rgba(255,255,255,.1);box-shadow:0 12px 32px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.14)}
.glass-l{background:rgba(255,255,255,.62);backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);border:1px solid rgba(255,255,255,.9);box-shadow:0 10px 30px rgba(20,24,40,.16),inset 0 1px 0 #fff}
.tab-ind{position:absolute;top:6px;bottom:6px;left:4px;width:calc((100% - 8px) / 5);border-radius:999px;transition:transform .55s cubic-bezier(.34,1.56,.64,1);pointer-events:none}.tab{position:relative;z-index:1;height:54px;margin:0 2px;border-radius:999px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-decoration:none;font-size:11px;letter-spacing:.1px;-webkit-tap-highlight-color:transparent;transition:color .25s}.tab-ic{position:relative;display:flex;transition:transform .5s cubic-bezier(.34,1.56,.64,1)}.tab-ic path{transition:fill-opacity .3s}.tab.on .tab-ic{transform:translateY(-1px) scale(1.1)}.tab:active .tab-ic{transform:scale(.86);transition-duration:.08s}.tab-dot{position:absolute;top:-1px;right:-3px;width:8px;height:8px;border-radius:999px;background:#FF7A2F}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1);cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.94);transition-duration:.08s}
.seg-ind{position:absolute;top:4px;bottom:4px;left:4px;width:calc((100% - 8px) / 4);border-radius:999px;transition:transform .5s cubic-bezier(.34,1.56,.64,1)}
.seg-b{position:relative;z-index:1;height:38px;border:0;border-radius:999px;background:transparent;font:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:color .25s}
.row{width:100%;display:flex;align-items:center;gap:12px;padding:12px 14px;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background .25s;-webkit-tap-highlight-color:transparent}
.row:active{background:var(--rp);transition-duration:0s}
.ic{flex:none;width:42px;height:42px;border-radius:999px;display:flex;align-items:center;justify-content:center}
.rowIn{animation:rowIn .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes rowIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.pulse{position:relative;width:8px;height:8px;border-radius:999px;background:var(--pc);flex:none}
.pulse::after{content:"";position:absolute;inset:0;border-radius:999px;background:var(--pc);animation:pl 1.6s ease-out infinite}
@keyframes pl{from{transform:scale(1);opacity:.7}to{transform:scale(2.8);opacity:0}}
.bar{height:6px;border-radius:999px;transform-origin:left;animation:barIn .8s .1s cubic-bezier(.2,.8,.2,1) both}
@keyframes barIn{from{transform:scaleX(0)}to{transform:scaleX(1)}}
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
@media (prefers-reduced-motion:reduce){.rowIn,.bar,.dim,.sheet,.pulse::after{animation:none}.seg-ind{transition:none}}`;

class Activity extends Board {
  componentWillUnmount() {
    clearTimeout(this.tA);
    clearTimeout(this.tB);
    clearTimeout(this.tC);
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
          bg2: '#F4F5F7',
          surf: '#FFFFFF',
          surf2: '#ECEEF2',
          ink: '#0B0B0F',
          ink2: '#4B4F5C',
          ink3: '#626775',
          line: '#ECEEF2',
          line2: '#D5D8E0',
          blue: '#1F5BD8',
          green: '#12803F',
          greenTint: 'rgba(18,128,63,.1)',
          pend: '#B4620B',
          tile: '#EEF0F4',
          btnLine: 'rgba(11,22,48,.1)',
          segInd: '#0B0B0F',
          rowPress: 'rgba(11,11,15,.04)',
          scrim: 'rgba(11,11,15,.35)',
          glassCls: 'glass-l',
          shadow: '0 1px 2px rgba(11,22,48,.06), 0 8px 24px rgba(11,22,48,.05)',
        }
      : {
          bg: '#000000',
          bg2: '#0A0A0B',
          surf: '#121214',
          surf2: '#1C1C20',
          ink: '#F5F5F7',
          ink2: '#A9A9B4',
          ink3: '#8B8B96',
          line: 'rgba(255,255,255,.06)',
          line2: '#3C3C44',
          blue: '#7FA6FF',
          green: '#5FDB8E',
          greenTint: 'rgba(95,219,142,.14)',
          pend: '#FFC23F',
          tile: '#1E1E23',
          btnLine: 'rgba(255,255,255,.14)',
          segInd: '#F5F5F7',
          rowPress: 'rgba(255,255,255,.05)',
          scrim: 'rgba(0,0,0,.7)',
          glassCls: 'glass',
          shadow: 'none',
        };
    const G = {
      in: 'M12 5v14M6 13l6 6 6-6',
      out: 'M12 19V5M6 11l6-6 6 6',
      cash: 'M4 8h13l-3-3M20 16H7l3 3',
      bill: 'M5 3.5A1.5 1.5 0 0 1 6.5 2h11A1.5 1.5 0 0 1 19 3.5V21l-2.33-1.5L14.33 21 12 19.5 9.67 21l-2.34-1.5L5 21zM9 7.5h6M9 11.5h6M9 15.5h3.5',
      air: 'M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
    };
    // [id, day, kind, title, sub, usd, local, rate, receipt, date, pending]
    const TX = [
      [
        'p1',
        'Pending',
        'out',
        'To Wanjiku M.',
        'Waiting for them to claim · 2 days left',
        -20,
        '',
        '',
        'rcpt_7Q2M…K4',
        'Today, 10:02 am',
        true,
      ],
      [
        'c',
        'Today',
        'in',
        'M-Pesa payment',
        '0712 345 678 · 9:58 am',
        10,
        'KSh 1,293.00',
        '129.30 KSh/$',
        'rcpt_Z81P…0D',
        'Today, 9:58 am',
        false,
      ],
      [
        'a',
        'Today',
        'in',
        'From Achieng W.',
        '9:41 am · 129.30 KSh/$',
        25,
        'KSh 3,232.50',
        '129.30 KSh/$',
        'rcpt_8F2K…Q7',
        'Today, 9:41 am',
        false,
      ],
      ['b', 'Today', 'out', 'To Yusuf', '8:15 am', -40, '', '', 'rcpt_3HX9…2B', 'Today, 8:15 am', false],
      [
        'd',
        'Yesterday',
        'out',
        'Mama Mboga Chama',
        'Contribution · 6:30 pm',
        -12.4,
        '',
        '',
        'rcpt_K4LL…9E',
        'Yesterday, 6:30 pm',
        false,
      ],
      [
        'e',
        'Yesterday',
        'cash',
        'Cash out to M-Pesa',
        '2:10 pm',
        -50,
        'KSh 6,465.00',
        '129.30 KSh/$',
        'rcpt_C0UT…5A',
        'Yesterday, 2:10 pm',
        false,
      ],
      [
        'f',
        'Earlier',
        'in',
        'From Otieno',
        'Mon 12 Dec · 129.10 KSh/$',
        120,
        'KSh 15,492.00',
        '129.10 KSh/$',
        'rcpt_9OTN…3F',
        'Mon 12 Dec, 4:48 pm',
        false,
      ],
      ['g', 'Earlier', 'out', 'To Fatuma', 'Sun 11 Dec', -15, '', '', 'rcpt_F4TM…1C', 'Sun 11 Dec, 11:20 am', false],
    ];
    const F = ['All', 'In', 'Out', 'Pending'];
    const fi = st.fi || 0;
    const fc = st.fc || 0;
    const keep = TX.filter(x => (fi === 0 ? true : fi === 1 ? x[5] > 0 : fi === 2 ? x[5] < 0 : x[10]));
    const money = v => (v > 0 ? '+' : '−') + '$' + Math.abs(v).toFixed(2);
    const look = x => {
      const isIn = x[5] > 0;
      return {
        icBg: isIn ? t.greenTint : t.tile,
        icFg: isIn ? t.green : t.ink,
        d: G[x[2]],
        amtFg: x[10] ? t.ink2 : isIn ? t.green : t.ink,
      };
    };
    let k = 0;
    const days = ['Pending', 'Today', 'Yesterday', 'Earlier']
      .map(day => {
        const rows = keep.filter(x => x[1] === day);
        return {
          day,
          has: rows.length > 0,
          isPending: day === 'Pending',
          rows: rows.map((x, i) => ({
            ...look(x),
            title: x[3],
            sub: x[4],
            amt: money(x[5]),
            local: x[6],
            hasLocal: !!x[6],
            pending: x[10],
            delay: k++ * 45 + 'ms',
            sep: i === 0 ? '1px solid transparent' : '1px solid ' + t.line,
            go: () => this.setState({ open: x[0] }),
          })),
        };
      })
      .filter(g => g.has);
    const o = TX.find(x => x[0] === st.open);
    const sel = o
      ? {
          ...look(o),
          title: o[3],
          amt: money(o[5]),
          local: o[6],
          hasLocal: !!o[6],
          pending: o[10],
          status: o[10] ? 'Pending' : o[5] > 0 ? 'Received' : 'Sent',
          stFg: o[10] ? t.pend : t.green,
          rows: [
            o[7] ? ['Rate used', o[7], "'Plus Jakarta Sans Variable', sans-serif"] : null,
            ['Receipt ID', o[8], "'JetBrains Mono', monospace"],
            ['Date', o[9], "'Plus Jakarta Sans Variable', sans-serif"],
          ]
            .filter(Boolean)
            .map((r, i) => ({
              k: r[0],
              v: r[1],
              font: r[2],
              sep: i === 0 ? '1px solid transparent' : '1px solid ' + t.line,
            })),
        }
      : {
          icBg: '',
          icFg: '',
          d: '',
          amtFg: '',
          title: '',
          amt: '',
          local: '',
          hasLocal: false,
          pending: false,
          status: '',
          stFg: '',
          rows: [],
        };
    const tb = st.tb != null ? st.tb : 3;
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
      },
      {
        label: 'Settings',
        shape: 'M15 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM9 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
        detail: 'M3.5 7h9M17.5 7h3M3.5 17h3M11.5 17h9',
      },
    ];
    return {
      t,
      toast,
      glassCls: t.glassCls,
      filters: F.map((l, i) => ({
        label: l,
        sel: String(i === fi),
        fg: i === fi ? (light ? '#FFFFFF' : '#000000') : t.ink3,
        go: () => {
          if (i !== fi) this.setState({ fi: i, fc: fc + 1 });
        },
      })),
      segMove: 'translateX(' + fi * 100 + '%)',
      listA: fc % 2 === 0,
      listB: fc % 2 === 1,
      days,
      empty: days.length === 0,
      hasAny: days.length > 0,
      sheetOpen: !!o,
      sel,
      closeSheet: () => this.setState({ open: null }),
      copyReceipt: () => {
        if (o) copyDo(o[8]);
      },
      tabs: tabs.map((x, i) => ({
        ...x,
        cls: i === tb ? 'tab on' : 'tab',
        current: i === tb ? 'page' : 'false',
        color: i === tb ? t.blue : t.ink3,
        fo: i === tb ? '.22' : '0',
        weight: i === tb ? '700' : '600',
        go: e => {
          e && e.preventDefault && e.preventDefault();
          this.setState({ tb: i });
        },
      })),
      nav: {
        ind: light ? 'rgba(11,11,15,.07)' : 'rgba(255,255,255,.13)',
        indShadow: light
          ? 'inset 0 1px 0 rgba(255,255,255,.9)'
          : 'inset 0 1px 0 rgba(255,255,255,.16), 0 0 0 .5px rgba(255,255,255,.06)',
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
              padding: '8px 16px 104px',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              '--rp': v.t.rowPress,
            }}
          >
            <h1
              style={{
                margin: '4px 4px 0',
                fontWeight: '800',
                fontSize: '32px',
                letterSpacing: '-.8px',
                lineHeight: '1.1',
              }}
            >
              {'Activity'}
            </h1>
            <section
              aria-label="This month"
              style={{
                borderRadius: '22px',
                background: v.t.surf,
                boxShadow: v.t.shadow,
                padding: '16px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <span style={{ fontSize: '13px', fontWeight: '600', color: v.t.ink3 }}>{'December so far'}</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: '13px', color: v.t.ink2 }}>{'Money in'}</span>
                  <b style={{ fontSize: '22px', letterSpacing: '-.4px', color: v.t.green }}>{'+$155.00'}</b>
                  <span className="bar" style={{ width: '100%', background: v.t.green }}></span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: '13px', color: v.t.ink2 }}>{'Money out'}</span>
                  <b style={{ fontSize: '22px', letterSpacing: '-.4px' }}>{'−$117.40'}</b>
                  <span className="bar" style={{ width: '82%', background: v.t.ink3 }}></span>
                </div>
              </div>
            </section>
            <div
              role="tablist"
              aria-label="Filter"
              style={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                padding: '4px',
                borderRadius: '999px',
                background: v.t.surf,
              }}
            >
              <span
                className="seg-ind"
                aria-hidden="true"
                style={{ background: v.t.segInd, transform: v.segMove }}
              ></span>
              {v.filters.map((b, i) => (
                <Fragment key={i}>
                  <button className="seg-b" role="tab" aria-selected={b.sel} onClick={b.go} style={{ color: b.fg }}>
                    {b.label}
                  </button>
                </Fragment>
              ))}
            </div>
            {v.listA && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {v.empty && (
                    <>
                      <div
                        className="rowIn"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '40px 20px',
                          textAlign: 'center',
                        }}
                      >
                        <span
                          className="ic"
                          style={{ width: '56px', height: '56px', background: v.t.surf2, color: v.t.ink3 }}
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
                            <path d="M5 3.5A1.5 1.5 0 0 1 6.5 2h11A1.5 1.5 0 0 1 19 3.5V21l-2.33-1.5L14.33 21 12 19.5 9.67 21l-2.34-1.5L5 21z"></path>
                          </svg>
                        </span>
                        <b style={{ fontSize: '16px' }}>{'Nothing here yet'}</b>
                        <span style={{ fontSize: '13.5px', color: v.t.ink3 }}>
                          {'Payments show up here as soon as they happen.'}
                        </span>
                      </div>
                    </>
                  )}
                  {v.days.map((g, i) => (
                    <Fragment key={i}>
                      <section aria-label={g.day} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <h2
                          style={{
                            margin: '0 4px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '13px',
                            fontWeight: '600',
                            color: v.t.ink3,
                            '--pc': v.t.pend,
                          }}
                        >
                          {g.isPending && (
                            <>
                              <span className="pulse" aria-hidden="true"></span>
                            </>
                          )}
                          {g.day}
                        </h2>
                        <div
                          style={{
                            borderRadius: '20px',
                            background: v.t.surf,
                            boxShadow: v.t.shadow,
                            overflow: 'hidden',
                          }}
                        >
                          {' '}
                          {g.rows.map((r, i) => (
                            <Fragment key={i}>
                              {' '}
                              <button
                                className="row rowIn"
                                onClick={r.go}
                                aria-label={`${r.title}, ${r.amt}`}
                                style={{ borderTop: r.sep, animationDelay: r.delay }}
                              >
                                {' '}
                                <span className="ic" style={{ background: r.icBg, color: r.icFg }}>
                                  <svg
                                    width="19"
                                    height="19"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                  >
                                    <path d={r.d}></path>
                                  </svg>
                                </span>{' '}
                                <span
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '2px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: '15px',
                                      fontWeight: '600',
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                    }}
                                  >
                                    {r.title}
                                  </span>
                                  <span
                                    style={{
                                      fontSize: '12.5px',
                                      color: v.t.ink3,
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                    }}
                                  >
                                    {r.sub}
                                  </span>
                                </span>{' '}
                                <span
                                  style={{
                                    flex: 'none',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'flex-end',
                                    gap: '2px',
                                  }}
                                >
                                  <span style={{ fontSize: '15px', fontWeight: '700', color: r.amtFg }}>{r.amt}</span>
                                  {r.hasLocal && (
                                    <>
                                      <span style={{ fontSize: '12px', color: v.t.ink3 }}>{r.local}</span>
                                    </>
                                  )}
                                </span>{' '}
                              </button>{' '}
                            </Fragment>
                          ))}{' '}
                        </div>
                      </section>
                    </Fragment>
                  ))}
                </div>
              </>
            )}
            {v.listB && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {v.empty && (
                    <>
                      <div
                        className="rowIn"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '40px 20px',
                          textAlign: 'center',
                        }}
                      >
                        <span
                          className="ic"
                          style={{ width: '56px', height: '56px', background: v.t.surf2, color: v.t.ink3 }}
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
                            <path d="M5 3.5A1.5 1.5 0 0 1 6.5 2h11A1.5 1.5 0 0 1 19 3.5V21l-2.33-1.5L14.33 21 12 19.5 9.67 21l-2.34-1.5L5 21z"></path>
                          </svg>
                        </span>
                        <b style={{ fontSize: '16px' }}>{'Nothing here yet'}</b>
                        <span style={{ fontSize: '13.5px', color: v.t.ink3 }}>
                          {'Payments show up here as soon as they happen.'}
                        </span>
                      </div>
                    </>
                  )}
                  {v.days.map((g, i) => (
                    <Fragment key={i}>
                      <section aria-label={g.day} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <h2
                          style={{
                            margin: '0 4px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '13px',
                            fontWeight: '600',
                            color: v.t.ink3,
                            '--pc': v.t.pend,
                          }}
                        >
                          {g.isPending && (
                            <>
                              <span className="pulse" aria-hidden="true"></span>
                            </>
                          )}
                          {g.day}
                        </h2>
                        <div
                          style={{
                            borderRadius: '20px',
                            background: v.t.surf,
                            boxShadow: v.t.shadow,
                            overflow: 'hidden',
                          }}
                        >
                          {' '}
                          {g.rows.map((r, i) => (
                            <Fragment key={i}>
                              {' '}
                              <button
                                className="row rowIn"
                                onClick={r.go}
                                aria-label={`${r.title}, ${r.amt}`}
                                style={{ borderTop: r.sep, animationDelay: r.delay }}
                              >
                                {' '}
                                <span className="ic" style={{ background: r.icBg, color: r.icFg }}>
                                  <svg
                                    width="19"
                                    height="19"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                  >
                                    <path d={r.d}></path>
                                  </svg>
                                </span>{' '}
                                <span
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '2px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: '15px',
                                      fontWeight: '600',
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                    }}
                                  >
                                    {r.title}
                                  </span>
                                  <span
                                    style={{
                                      fontSize: '12.5px',
                                      color: v.t.ink3,
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                    }}
                                  >
                                    {r.sub}
                                  </span>
                                </span>{' '}
                                <span
                                  style={{
                                    flex: 'none',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'flex-end',
                                    gap: '2px',
                                  }}
                                >
                                  <span style={{ fontSize: '15px', fontWeight: '700', color: r.amtFg }}>{r.amt}</span>
                                  {r.hasLocal && (
                                    <>
                                      <span style={{ fontSize: '12px', color: v.t.ink3 }}>{r.local}</span>
                                    </>
                                  )}
                                </span>{' '}
                              </button>{' '}
                            </Fragment>
                          ))}{' '}
                        </div>
                      </section>
                    </Fragment>
                  ))}
                </div>
              </>
            )}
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
                  </span>{' '}
                  <span className="tab-lb" style={{ fontWeight: n.weight }}>
                    {n.label}
                  </span>{' '}
                </a>
              </Fragment>
            ))}
          </nav>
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
                  aria-label="Payment details"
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
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      textAlign: 'center',
                    }}
                  >
                    <span
                      className="ic"
                      style={{ width: '56px', height: '56px', background: v.sel.icBg, color: v.sel.icFg }}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={v.sel.d}></path>
                      </svg>
                    </span>
                    <b style={{ fontSize: '40px', letterSpacing: '-1.4px', color: v.sel.amtFg }}>{v.sel.amt}</b>
                    {v.sel.hasLocal && (
                      <>
                        <span style={{ marginTop: '-6px', fontSize: '14px', color: v.t.ink3 }}>{v.sel.local}</span>
                      </>
                    )}
                    <span style={{ fontSize: '16px', fontWeight: '700' }}>{v.sel.title}</span>
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '5px 12px',
                        borderRadius: '999px',
                        background: v.t.surf2,
                        fontSize: '12.5px',
                        fontWeight: '700',
                        color: v.sel.stFg,
                        '--pc': v.sel.stFg,
                      }}
                    >
                      {v.sel.pending && (
                        <>
                          <span className="pulse"></span>
                        </>
                      )}
                      {v.sel.status}
                    </span>
                  </div>
                  <div style={{ borderRadius: '18px', background: v.t.bg2, padding: '4px 16px' }}>
                    {' '}
                    {v.sel.rows.map((r, i) => (
                      <Fragment key={i}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '12px',
                            padding: '12px 0',
                            borderTop: r.sep,
                            fontSize: '14px',
                          }}
                        >
                          <span style={{ color: v.t.ink2 }}>{r.k}</span>
                          <span style={{ fontFamily: r.font, fontWeight: '700', textAlign: 'right' }}>{r.v}</span>
                        </div>
                      </Fragment>
                    ))}{' '}
                  </div>
                  <button
                    className="press"
                    onClick={v.copyReceipt}
                    style={{
                      height: '52px',
                      borderRadius: '999px',
                      border: `1.5px solid ${v.t.btnLine}`,
                      background: 'transparent',
                      color: v.t.ink,
                      font: 'inherit',
                      fontSize: '15px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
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
                      <path d="M9 9h11v11H9zM5 15H4V4h11v1"></path>
                    </svg>
                    {'Copy receipt ID'}
                  </button>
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

export default Activity;
