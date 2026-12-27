// @ts-nocheck
// Generated from the Groups board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.glass{background:rgba(30,30,34,.55);backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);border:1px solid rgba(255,255,255,.1);box-shadow:0 12px 32px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.14)}
.glass-l{background:rgba(255,255,255,.62);backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);border:1px solid rgba(255,255,255,.9);box-shadow:0 10px 30px rgba(20,24,40,.16),inset 0 1px 0 #fff}
.tab-ind{position:absolute;top:6px;bottom:6px;left:4px;width:calc((100% - 8px) / 5);border-radius:999px;transition:transform .55s cubic-bezier(.34,1.56,.64,1);pointer-events:none}.tab{position:relative;z-index:1;height:54px;margin:0 2px;border-radius:999px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-decoration:none;font-size:11px;letter-spacing:.1px;-webkit-tap-highlight-color:transparent;transition:color .25s}.tab-ic{position:relative;display:flex;transition:transform .5s cubic-bezier(.34,1.56,.64,1)}.tab-ic path{transition:fill-opacity .3s}.tab.on .tab-ic{transform:translateY(-1px) scale(1.1)}.tab:active .tab-ic{transform:scale(.86);transition-duration:.08s}.tab-dot{position:absolute;top:-1px;right:-3px;width:8px;height:8px;border-radius:999px;background:#FF7A2F}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1);cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.96);transition-duration:.08s}
.card{width:100%;border:0;font:inherit;text-align:left;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.34,1.56,.64,1)}
.card:active{transform:scale(.97);transition-duration:.08s}
.stack{display:flex}
.stack span{width:30px;height:30px;margin-left:-8px;border-radius:999px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800}
.stack span:first-child{margin-left:0}
.pgF{animation:pgF .42s cubic-bezier(.2,.8,.2,1) both}
.pgB{animation:pgB .42s cubic-bezier(.2,.8,.2,1) both}
@keyframes pgF{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:none}}
@keyframes pgB{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:none}}
.rowIn{animation:rowIn .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes rowIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.pulse{position:relative;width:8px;height:8px;border-radius:999px;background:var(--pc);flex:none}
.pulse::after{content:"";position:absolute;inset:0;border-radius:999px;background:var(--pc);animation:pl 1.6s ease-out infinite}
@keyframes pl{from{transform:scale(1);opacity:.7}to{transform:scale(2.8);opacity:0}}
.seg{display:flex;gap:3px;height:10px;border-radius:999px;overflow:hidden}
.seg i{display:block;height:100%;transform-origin:left;animation:segIn .7s cubic-bezier(.2,.8,.2,1) both}
@keyframes segIn{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.vbar{position:relative;display:flex;height:14px;border-radius:999px;overflow:hidden}
.vbar i{display:block;height:100%;transition:width .7s cubic-bezier(.34,1.3,.64,1)}
.pill{padding:4px 10px;border-radius:999px;font-size:11.5px;font-weight:800;letter-spacing:.4px}
.pop{animation:pop .5s cubic-bezier(.34,1.56,.64,1) both}
@keyframes pop{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.pgF,.pgB,.rowIn,.pulse::after,.seg i,.pop{animation:none}.vbar i{transition:none}}`;

class Groups extends Board {
  componentWillUnmount() {
    clearTimeout(this.tTip);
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
          ink3: '#9297A3',
          line: '#ECEEF2',
          action: '#1F5BD8',
          blue: '#1F5BD8',
          green: '#12803F',
          greenBar: '#36C26A',
          orange: '#C2410C',
          coral: '#D93A35',
          btnLine: 'rgba(11,22,48,.12)',
          glassCls: 'glass-l',
          chatBtn: '#FFFFFF',
          tipBg: '#0B0B0F',
          tipFg: '#FFFFFF',
          shadow: '0 1px 2px rgba(11,22,48,.06), 0 8px 24px rgba(11,22,48,.05)',
          glow: 'radial-gradient(90% 60% at 100% 0%, rgba(54,194,106,.12) 0%, rgba(54,194,106,0) 60%), radial-gradient(70% 50% at 0% 0%, rgba(47,107,255,.08) 0%, rgba(47,107,255,0) 60%)',
        }
      : {
          bg: '#000000',
          surf: '#121214',
          surf2: '#1C1C20',
          ink: '#F5F5F7',
          ink2: '#A9A9B4',
          ink3: '#6E6E79',
          line: 'rgba(255,255,255,.06)',
          action: '#2F6BFF',
          blue: '#7FA6FF',
          green: '#5FDB8E',
          greenBar: '#36C26A',
          orange: '#FFA36B',
          coral: '#F0524D',
          btnLine: 'rgba(255,255,255,.14)',
          glassCls: 'glass',
          chatBtn: '#1C1C20',
          tipBg: '#F5F5F7',
          tipFg: '#000000',
          shadow: 'none',
          glow: 'radial-gradient(90% 60% at 100% 0%, rgba(54,194,106,.20) 0%, rgba(54,194,106,0) 60%), radial-gradient(70% 50% at 0% 0%, rgba(47,107,255,.16) 0%, rgba(47,107,255,0) 60%)',
        };
    const PC = ['#2F6BFF', '#36C26A', '#FF7A2F', '#FFC23F', '#8B6BFF'];
    // [initial, name, contributed]
    const M = [
      ['A', 'You', 300],
      ['W', 'Wanjiku Mwangi', 340],
      ['O', 'Otieno Kamau', 250],
      ['F', 'Fatuma Ali', 200],
      ['Y', 'Yusuf Hassan', 150],
    ];
    const total = M.reduce((s, x) => s + x[2], 0);
    const pw = M.map(x => x[2] / total);
    const pct = v => (v * 100).toFixed(1).replace('.0', '') + '%';
    const screen = st.s || 'list';
    const dir = st.dir || 'f';
    const go = (s, d) => this.setState({ s, dir: d || 'f' });
    // votes: index -> 'approve' | 'withhold' | 'veto' | null; my vote is index 0
    const mine = st.mine || null;
    const V = [mine, 'approve', 'approve', 'withhold', null];
    const sum = k => V.reduce((s, x, i) => s + (x === k ? pw[i] : 0), 0);
    const ap = sum('approve'),
      wh = sum('withhold'),
      veto = V.includes('veto');
    const notVoted = V.reduce((s, x, i) => s + (x ? 0 : pw[i]), 0);
    const passes = ap > 0.5;
    const AMT = 300;
    const money = v => '$' + v.toFixed(2);
    const buzz = p => {};
    const vote = k => {
      buzz(k === 'veto' ? [20, 60, 20] : 12);
      this.setState({ mine: k });
    };
    const tag = x =>
      x === 'approve'
        ? ['APPROVED', light ? 'rgba(18,128,63,.12)' : 'rgba(95,219,142,.14)', t.green]
        : x === 'withhold'
          ? ['WITHHELD', t.surf2, t.ink2]
          : x === 'veto'
            ? ['VETO', light ? 'rgba(217,58,53,.1)' : 'rgba(240,82,77,.16)', t.coral]
            : ['WAITING', t.surf2, t.ink3];
    const v = {
      ap: ap * 100 + '%',
      wh: wh * 100 + '%',
      notVoted: pct(notVoted) + ' not voted',
      summary: passes ? 'Majority reached' : pct(ap) + ' approved so far · needs over 50%',
      rows: [
        { k: 'Majority (over 50%)', v: passes ? 'Reached' : pct(ap) + ' so far', c: passes ? t.green : t.ink },
        { k: 'Withheld shares', v: '−' + money(AMT * wh), c: t.ink2 },
        veto
          ? { k: 'Outcome', v: 'Blocked by veto', c: t.coral }
          : { k: 'Would pay out', v: money(AMT * (1 - wh)), c: t.ink },
      ],
      votes: M.map((x, i) => {
        const g = tag(V[i]);
        return {
          i: x[0],
          name: x[1],
          power: pct(pw[i]),
          label: g[0],
          bg: g[1],
          fg: g[2],
          wait: !V[i],
          anim: i === 0 && mine ? 'pop' : '',
          sep: i === 0 ? '1px solid transparent' : '1px solid ' + t.line,
        };
      }),
      canVote: !mine,
      voted: !!mine,
      canExecute: passes && !veto,
    };
    const tb = st.tb != null ? st.tb : 2;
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
    const power = pw.map((p, i) => ({ w: p * 100 + '%', c: PC[i] }));
    return {
      t,
      glassCls: t.glassCls,
      v,
      power,
      is: { list: screen === 'list', detail: screen === 'detail', vote: screen === 'vote' },
      pg: dir === 'b' ? 'pgB' : 'pgF',
      showNav: screen !== 'vote',
      votesOpen: mine ? '0 votes open' : '1 vote open',
      groups: [
        {
          name: 'Mama Mboga Chama',
          sub: '6 members · $1,240.00 pooled',
          pool: true,
          cast: false,
          vote: !mine,
          faces: ['W', 'O', 'F', '+3'],
          power,
          delay: '0ms',
          go: () => go('detail'),
        },
        {
          name: 'Family Harambee',
          sub: '4 members · $380.00 pooled',
          pool: true,
          cast: false,
          vote: false,
          faces: ['A', 'J', 'K', '+1'],
          power: [0.4, 0.3, 0.2, 0.1].map((p, i) => ({ w: p * 100 + '%', c: PC[i] })),
          delay: '60ms',
          go: () => go('detail'),
        },
        {
          name: 'Football team',
          sub: '12 members · broadcast',
          pool: false,
          cast: true,
          vote: false,
          faces: [],
          power: [],
          delay: '120ms',
          go: () => {},
        },
      ],
      faces: ['A', 'W', 'O', 'F', 'Y'],
      members: M.map((x, i) => ({
        i: x[0],
        name: x[1],
        sub: 'contributed ' + money(x[2]),
        share: pct(pw[i]),
        c: PC[i],
        right: t.ink,
        delay: i * 40 + 'ms',
        sep: i === 0 ? '1px solid transparent' : '1px solid ' + t.line,
      })).concat([
        {
          i: 'N',
          name: 'Njeri K.',
          sub: 'waiting for the group to vote',
          share: 'PENDING',
          c: t.ink3,
          right: t.ink3,
          delay: '200ms',
          sep: '1px solid ' + t.line,
        },
      ]),
      chatDot: !st.chatSeen,
      chatTip: !!st.chatTip,
      openChat: () => {
        buzz(8);
        clearTimeout(this.tTip);
        this.setState({ chatSeen: true, chatTip: true });
        this.tTip = setTimeout(() => this.setState({ chatTip: false }), 1800);
      },
      toList: () => go('list', 'b'),
      toVote: () => go('vote'),
      toDetail: () => go('detail', 'b'),
      approve: () => vote('approve'),
      withhold: () => vote('withhold'),
      veto: () => vote('veto'),
      undo: () => this.setState({ mine: null }),
      tabs: tabs.map((x, i) => ({
        ...x,
        cls: i === tb ? 'tab on' : 'tab',
        current: i === tb ? 'page' : 'false',
        color: i === tb ? t.blue : t.ink3,
        fo: i === tb ? '.22' : '0',
        weight: i === tb ? '700' : '600',
        dot: !!x.dot && i !== tb,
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
          {v.is.list && (
            <>
              <div
                className={`scr ${v.pg}`}
                style={{
                  flex: '1',
                  overflow: 'auto',
                  padding: '8px 16px 104px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '4px 4px 0' }}>
                  <h1
                    style={{
                      flex: '1',
                      margin: '0',
                      fontWeight: '800',
                      fontSize: '32px',
                      letterSpacing: '-.8px',
                      lineHeight: '1.1',
                    }}
                  >
                    {'Groups'}
                  </h1>
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '7px',
                      padding: '7px 12px',
                      borderRadius: '999px',
                      background: v.t.surf,
                      fontSize: '13px',
                      fontWeight: '700',
                      '--pc': '#FF7A2F',
                    }}
                  >
                    <span className="pulse"></span>
                    {v.votesOpen}
                  </span>
                  <button
                    className="press"
                    aria-label="Create new group"
                    style={{
                      height: '40px',
                      padding: '0 14px 0 10px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.t.action,
                      color: '#fff',
                      font: 'inherit',
                      fontSize: '14px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14"></path>
                    </svg>
                    {'New'}
                  </button>
                </div>
                {v.groups.map((g, i) => (
                  <Fragment key={i}>
                    <button
                      className="card rowIn"
                      onClick={g.go}
                      aria-label={`${g.name}, ${g.sub}`}
                      style={{
                        borderRadius: '24px',
                        background: v.t.surf,
                        boxShadow: v.t.shadow,
                        padding: '18px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '14px',
                        animationDelay: g.delay,
                      }}
                    >
                      <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {g.pool && (
                          <>
                            <div className="stack">
                              {g.faces.map((f, i) => (
                                <Fragment key={i}>
                                  <span
                                    style={{ background: v.t.surf2, color: v.t.ink, border: `2px solid ${v.t.surf}` }}
                                  >
                                    {f}
                                  </span>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        )}
                        {g.cast && (
                          <>
                            <span
                              style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '12px',
                                background: v.t.surf2,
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
                                <path d="M3 10v4h4l6 4V6L7 10zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"></path>
                              </svg>
                            </span>
                          </>
                        )}
                        <span style={{ flex: '1' }}></span>
                        {g.vote && (
                          <>
                            <span
                              className="pill"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                background: 'rgba(255,122,47,.14)',
                                color: v.t.orange,
                                '--pc': '#FF7A2F',
                              }}
                            >
                              <span className="pulse"></span>
                              {'VOTE OPEN'}
                            </span>
                          </>
                        )}
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={v.t.ink3}
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 6l6 6-6 6"></path>
                        </svg>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '18px', fontWeight: '800', letterSpacing: '-.3px' }}>{g.name}</span>
                        <span style={{ fontSize: '13.5px', color: v.t.ink2 }}>{g.sub}</span>
                      </div>
                      {g.pool && (
                        <>
                          <div className="seg" style={{ width: '100%' }}>
                            {g.power.map((p, i) => (
                              <Fragment key={i}>
                                <i style={{ width: p.w, background: p.c }}></i>
                              </Fragment>
                            ))}
                          </div>
                        </>
                      )}
                    </button>
                  </Fragment>
                ))}
              </div>
            </>
          )}
          {v.is.detail && (
            <>
              <div className={v.pg} style={{ flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}>
                <div style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 12px 0' }}>
                  <button
                    className="press"
                    onClick={v.toList}
                    aria-label="Back to groups"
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
                  <span style={{ flex: '1', textAlign: 'center', fontSize: '16px', fontWeight: '700' }}>
                    {'Mama Mboga Chama'}
                  </span>
                  <span style={{ position: 'relative', flex: 'none' }}>
                    <button
                      className="press"
                      onClick={v.openChat}
                      aria-label="Group chat, 1 unread"
                      style={{
                        position: 'relative',
                        width: '44px',
                        height: '44px',
                        borderRadius: '999px',
                        border: '0',
                        background: v.t.chatBtn,
                        color: v.t.ink,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg
                        width="21"
                        height="21"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"></path>
                      </svg>
                      {v.chatDot && (
                        <>
                          <span
                            style={{
                              position: 'absolute',
                              top: '9px',
                              right: '9px',
                              width: '10px',
                              height: '10px',
                              borderRadius: '999px',
                              background: '#36C26A',
                              boxShadow: `0 0 0 2.5px ${v.t.chatBtn}`,
                            }}
                          ></span>
                        </>
                      )}
                    </button>
                    {v.chatTip && (
                      <>
                        <span
                          className="pop"
                          role="status"
                          style={{
                            position: 'absolute',
                            top: '50px',
                            right: '0',
                            zIndex: '30',
                            whiteSpace: 'nowrap',
                            padding: '8px 12px',
                            borderRadius: '12px',
                            background: v.t.tipBg,
                            color: v.t.tipFg,
                            fontSize: '12.5px',
                            fontWeight: '700',
                            boxShadow: '0 8px 24px rgba(0,0,0,.25)',
                          }}
                        >
                          {'Opens Group chat →'}
                        </span>
                      </>
                    )}
                  </span>
                </div>
                <div
                  className="scr"
                  style={{
                    flex: '1',
                    overflow: 'auto',
                    padding: '10px 16px 104px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '18px',
                  }}
                >
                  <section
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: '26px',
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '14px',
                    }}
                  >
                    <div
                      aria-hidden="true"
                      style={{ position: 'absolute', inset: '0', background: v.t.glow, pointerEvents: 'none' }}
                    ></div>
                    <div
                      style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        gap: '12px',
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '13px', color: v.t.ink2 }}>{'Pooled'}</span>
                        <b style={{ fontSize: '40px', letterSpacing: '-1.4px', lineHeight: '1' }}>
                          {'$1,240'}
                          <span style={{ fontSize: '24px', color: v.t.ink3 }}>{'.00'}</span>
                        </b>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                        <span style={{ fontSize: '13px', color: v.t.ink2 }}>{'Members'}</span>
                        <div className="stack">
                          {v.faces.map((f, i) => (
                            <Fragment key={i}>
                              <span style={{ background: v.t.surf2, color: v.t.ink, border: `2px solid ${v.t.surf}` }}>
                                {f}
                              </span>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>
                  <button
                    className="card"
                    onClick={v.toVote}
                    style={{
                      borderRadius: '22px',
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      border: '1.5px solid rgba(255,122,47,.45)',
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                    }}
                  >
                    <div
                      style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', '--pc': '#FF7A2F' }}
                    >
                      <span className="pulse"></span>
                      <span style={{ flex: '1', fontSize: '13px', fontWeight: '700', color: v.t.orange }}>
                        {'Vote open'}
                      </span>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: v.t.blue }}>{'Review'}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={v.t.blue}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M9 6l6 6-6 6"></path>
                      </svg>
                    </div>
                    <span style={{ fontSize: '16px', fontWeight: '700', lineHeight: '1.35' }}>
                      {'Pay $300.00 to Kamau Wholesalers'}
                    </span>
                    <div className="vbar" style={{ width: '100%', background: v.t.surf2 }}>
                      <i style={{ width: v.v.ap, background: v.t.greenBar }}></i>
                      <i style={{ width: v.v.wh, background: v.t.ink3 }}></i>
                      <span
                        style={{
                          position: 'absolute',
                          left: '50%',
                          top: '-2px',
                          bottom: '-2px',
                          width: '2px',
                          background: v.t.ink,
                        }}
                      ></span>
                    </div>
                    <span style={{ fontSize: '12.5px', color: v.t.ink3 }}>{v.v.summary}</span>
                  </button>
                  <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span style={{ margin: '0 4px', fontSize: '13px', fontWeight: '600', color: v.t.ink3 }}>
                      {'Voting power'}
                    </span>
                    <div className="seg" style={{ height: '12px' }}>
                      {v.power.map((p, i) => (
                        <Fragment key={i}>
                          <i style={{ width: p.w, background: p.c }}></i>
                        </Fragment>
                      ))}
                    </div>
                    <span style={{ margin: '0 4px', fontSize: '12.5px', color: v.t.ink3 }}>
                      {'Contribution-based split · majority + no veto to pass'}
                    </span>
                  </section>
                  <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ margin: '0 4px', fontSize: '13px', fontWeight: '600', color: v.t.ink3 }}>
                      {'Members'}
                    </span>
                    <div
                      style={{ borderRadius: '20px', background: v.t.surf, boxShadow: v.t.shadow, overflow: 'hidden' }}
                    >
                      {' '}
                      {v.members.map((m, i) => (
                        <Fragment key={i}>
                          {' '}
                          <div
                            className="rowIn"
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '12px',
                              padding: '12px 16px',
                              borderTop: m.sep,
                              animationDelay: m.delay,
                            }}
                          >
                            <span
                              style={{
                                position: 'relative',
                                flex: 'none',
                                width: '40px',
                                height: '40px',
                                borderRadius: '999px',
                                background: v.t.surf2,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '800',
                                fontSize: '15px',
                              }}
                            >
                              <span
                                style={{
                                  position: 'absolute',
                                  left: '-1px',
                                  bottom: '-1px',
                                  width: '12px',
                                  height: '12px',
                                  borderRadius: '999px',
                                  background: m.c,
                                  boxShadow: `0 0 0 2.5px ${v.t.surf}`,
                                }}
                              ></span>
                              {m.i}
                            </span>
                            <span
                              style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}
                            >
                              <span style={{ fontSize: '15px', fontWeight: '600' }}>{m.name}</span>
                              <span style={{ fontSize: '12.5px', color: v.t.ink3 }}>{m.sub}</span>
                            </span>
                            <span style={{ fontSize: '14px', fontWeight: '800', color: m.right }}>{m.share}</span>
                          </div>{' '}
                        </Fragment>
                      ))}{' '}
                    </div>
                  </section>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <button
                      className="press"
                      style={{
                        height: '54px',
                        borderRadius: '999px',
                        border: '0',
                        background: v.t.action,
                        color: '#fff',
                        font: 'inherit',
                        fontSize: '15px',
                        fontWeight: '700',
                      }}
                    >
                      {'Contribute'}
                    </button>
                    <button
                      className="press"
                      style={{
                        height: '54px',
                        borderRadius: '999px',
                        border: `1.5px solid ${v.t.btnLine}`,
                        background: 'transparent',
                        color: v.t.ink,
                        font: 'inherit',
                        fontSize: '14px',
                        fontWeight: '700',
                      }}
                    >
                      {'Request a withdrawal'}
                    </button>
                  </div>
                  <button
                    className="press"
                    style={{
                      height: '50px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.t.surf,
                      color: v.t.ink,
                      font: 'inherit',
                      fontSize: '15px',
                      fontWeight: '700',
                    }}
                  >
                    {'Send to everyone'}
                  </button>
                  <button
                    style={{
                      alignSelf: 'center',
                      minHeight: '44px',
                      border: '0',
                      background: 'transparent',
                      color: v.t.blue,
                      font: 'inherit',
                      fontSize: '14px',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    {'Manage members'}
                  </button>
                </div>
              </div>
            </>
          )}
          {v.is.vote && (
            <>
              <div className={v.pg} style={{ flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}>
                <div style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 12px 0' }}>
                  <button
                    className="press"
                    onClick={v.toDetail}
                    aria-label="Back to the group"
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
                  <span
                    style={{ flex: '1', textAlign: 'center', fontSize: '16px', fontWeight: '700', marginRight: '44px' }}
                  >
                    {'Withdrawal vote'}
                  </span>
                </div>
                <div
                  className="scr"
                  style={{
                    flex: '1',
                    overflow: 'auto',
                    padding: '10px 16px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '18px',
                  }}
                >
                  <section
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 0 4px',
                      textAlign: 'center',
                    }}
                  >
                    <b style={{ fontSize: '48px', letterSpacing: '-1.8px', lineHeight: '1' }}>
                      {'$300'}
                      <span style={{ fontSize: '28px', color: v.t.ink3 }}>{'.00'}</span>
                    </b>
                    <span style={{ fontSize: '15px', color: v.t.ink2 }}>
                      {'to '}
                      <b style={{ color: v.t.ink }}>{'Kamau Wholesalers'}</b>
                    </span>
                    <span
                      style={{
                        marginTop: '6px',
                        padding: '8px 14px',
                        borderRadius: '14px',
                        background: v.t.surf,
                        fontSize: '14px',
                        color: v.t.ink2,
                      }}
                    >
                      {'“Stock for the December market”'}
                    </span>
                  </section>
                  <section
                    style={{
                      borderRadius: '22px',
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span style={{ color: v.t.ink2 }}>{'Approved'}</span>
                      <span style={{ color: v.t.ink3 }}>{v.v.notVoted}</span>
                    </div>
                    <div className="vbar" style={{ background: v.t.surf2 }}>
                      <i style={{ width: v.v.ap, background: v.t.greenBar }}></i>
                      <i style={{ width: v.v.wh, background: v.t.ink3 }}></i>
                      <span
                        style={{
                          position: 'absolute',
                          left: '50%',
                          top: '-2px',
                          bottom: '-2px',
                          width: '2px',
                          background: v.t.ink,
                        }}
                      ></span>
                    </div>
                    {v.v.rows.map((r, i) => (
                      <Fragment key={i}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '10px',
                            paddingTop: '10px',
                            borderTop: `1px solid ${v.t.line}`,
                            fontSize: '14px',
                          }}
                        >
                          <span style={{ color: v.t.ink2 }}>{r.k}</span>
                          <b style={{ color: r.c }}>{r.v}</b>
                        </div>
                      </Fragment>
                    ))}
                  </section>
                  <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ margin: '0 4px', fontSize: '13px', fontWeight: '600', color: v.t.ink3 }}>
                      {'Votes'}
                    </span>
                    <div
                      style={{ borderRadius: '20px', background: v.t.surf, boxShadow: v.t.shadow, overflow: 'hidden' }}
                    >
                      {' '}
                      {v.v.votes.map((m, i) => (
                        <Fragment key={i}>
                          {' '}
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '12px',
                              padding: '11px 16px',
                              borderTop: m.sep,
                            }}
                          >
                            <span
                              style={{
                                flex: 'none',
                                width: '36px',
                                height: '36px',
                                borderRadius: '999px',
                                background: v.t.surf2,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '800',
                                fontSize: '14px',
                              }}
                            >
                              {m.i}
                            </span>
                            <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                              <span style={{ fontSize: '15px', fontWeight: '600' }}>{m.name}</span>
                              <span style={{ fontSize: '12px', color: v.t.ink3 }}>
                                {m.power}
                                {' of the vote'}
                              </span>
                            </span>
                            <span
                              className={`pill ${m.anim}`}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                background: m.bg,
                                color: m.fg,
                                '--pc': m.fg,
                              }}
                            >
                              {m.wait && (
                                <>
                                  <span className="pulse" style={{ width: '6px', height: '6px' }}></span>
                                </>
                              )}
                              {m.label}
                            </span>
                          </div>{' '}
                        </Fragment>
                      ))}{' '}
                    </div>
                  </section>
                  {v.v.canVote && (
                    <>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <button
                          className="press"
                          onClick={v.approve}
                          style={{
                            height: '56px',
                            borderRadius: '999px',
                            border: '0',
                            background: v.t.action,
                            color: '#fff',
                            font: 'inherit',
                            fontSize: '16px',
                            fontWeight: '700',
                          }}
                        >
                          {'Approve'}
                        </button>
                        <button
                          className="press"
                          onClick={v.withhold}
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
                          {'Withhold my share only'}
                        </button>
                        <button
                          onClick={v.veto}
                          style={{
                            minHeight: '44px',
                            border: '0',
                            background: 'transparent',
                            color: v.t.coral,
                            font: 'inherit',
                            fontSize: '14px',
                            fontWeight: '700',
                            cursor: 'pointer',
                          }}
                        >
                          {'Reject the whole thing'}
                        </button>
                      </div>
                    </>
                  )}
                  {v.v.voted && (
                    <>
                      <div className="pop" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {v.v.canExecute && (
                          <>
                            <button
                              className="press"
                              style={{
                                height: '56px',
                                borderRadius: '999px',
                                border: '0',
                                background: v.t.action,
                                color: '#fff',
                                font: 'inherit',
                                fontSize: '16px',
                                fontWeight: '700',
                              }}
                            >
                              {'Execute payout'}
                            </button>
                          </>
                        )}
                        <button
                          onClick={v.undo}
                          style={{
                            minHeight: '44px',
                            border: '0',
                            background: 'transparent',
                            color: v.t.ink3,
                            font: 'inherit',
                            fontSize: '13px',
                            fontWeight: '700',
                            cursor: 'pointer',
                            visibility: 'hidden',
                          }}
                        >
                          {'Reset my vote (demo)'}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
          {v.showNav && (
            <>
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
            </>
          )}
        </div>
      </>
    );
  }
}

export default Groups;
