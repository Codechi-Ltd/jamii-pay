// @ts-nocheck
// Generated from the GroupNew board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.num{font-variant-numeric:tabular-nums}
.mono{font-family:'JetBrains Mono',monospace;font-weight:700}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1),background-color .25s,color .25s,border-color .25s,opacity .25s;cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.96);transition-duration:.07s}
.lbl{margin:0 4px;font-size:13px;font-weight:700}
.av{flex:none;border-radius:999px;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;box-sizing:border-box}
.nameIn{flex:1;min-width:0;border:0;outline:none;background:transparent;font:700 18px 'Plus Jakarta Sans Variable',sans-serif;letter-spacing:-.2px}
.opt{display:flex;align-items:center;gap:12px;width:100%;padding:14px;border-radius:18px;font:inherit;text-align:left;box-sizing:border-box}
.ic{flex:none;width:40px;height:40px;border-radius:12px;color:#fff;display:flex;align-items:center;justify-content:center}
.radio{flex:none;width:24px;height:24px;border-radius:999px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;transition:background-color .25s,border-color .25s}
.tick{animation:tick .4s cubic-bezier(.34,1.56,.64,1) both}
@keyframes tick{from{transform:scale(0)}to{transform:none}}
.reveal{animation:reveal .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes reveal{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.pbar{display:flex;gap:3px;height:8px;border-radius:999px;overflow:hidden}
.pbar i{display:block;height:100%;transition:flex-grow .6s cubic-bezier(.34,1.3,.64,1)}
.chipIn{animation:chipIn .4s cubic-bezier(.34,1.56,.64,1) both}
@keyframes chipIn{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:none}}
.gav{transition:background-color .35s}
.dim{animation:fade .25s ease both}
@keyframes fade{from{opacity:0}to{opacity:1}}
.veil{animation:veil .5s cubic-bezier(.34,1.56,.64,1) both}
@keyframes veil{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}
.spin{width:40px;height:40px;box-sizing:border-box;border-radius:999px;border:3.5px solid currentColor;border-right-color:transparent;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.pgF{animation:pgF .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes pgF{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:none}}
.badge{animation:badge .8s cubic-bezier(.34,1.56,.64,1) .1s both}
@keyframes badge{from{transform:scale(.3) rotate(-20deg);opacity:0}to{transform:none;opacity:1}}
.rise{animation:rise .5s cubic-bezier(.2,.8,.2,1) both}
@keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.conf{position:absolute;top:-12px;width:8px;height:14px;border-radius:2px;opacity:0;animation:conf 2.4s cubic-bezier(.25,.6,.4,1) both}
@keyframes conf{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--dx),620px) rotate(var(--r))}}
@media (prefers-reduced-motion:reduce){.tick,.reveal,.chipIn,.dim,.veil,.pgF,.badge,.rise{animation:none}.conf{display:none}.pbar i,.press{transition:none}}`;

class GroupNew extends Board {
  componentWillUnmount() {
    clearTimeout(this.t1);
    clearTimeout(this.t2);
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
          selBg: 'rgba(31,91,216,.05)',
          rowOn: 'rgba(31,91,216,.05)',
          focus: '0 0 0 4px rgba(31,91,216,.12)',
          segOn: '#FFFFFF',
          segShadow: '0 1px 3px rgba(11,22,48,.12)',
          sep: 'rgba(11,22,48,.08)',
          scrim: 'rgba(11,11,15,.35)',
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
          selBg: 'rgba(47,107,255,.10)',
          rowOn: 'rgba(47,107,255,.08)',
          focus: '0 0 0 4px rgba(47,107,255,.18)',
          segOn: '#3A3A42',
          segShadow: 'none',
          sep: 'rgba(255,255,255,.07)',
          scrim: 'rgba(0,0,0,.65)',
          shadow: 'none',
        };
    const buzz = p => {};
    const PAL = ['#E39B2D', '#2F6BFF', '#36C26A', '#8E6CF0', '#E0697A', '#2BB3A3'];
    const name = st.name || '';
    const nt = name.trim();
    const ok = nt.length >= 3;
    const words = nt.split(/\s+/).filter(Boolean);
    const ini = words.length ? (words[0][0] + (words[1] ? words[1][0] : '')).toUpperCase() : '';
    let h = 0;
    for (const ch of nt) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const avBg = nt ? PAL[h % PAL.length] : t.surf2;
    const kind = st.kind || 'pool';
    const power = st.power || 'equal';
    const sel = st.sel || [];
    const CONTACTS = [
      { id: 'am', i: 'W', name: 'Wanjiku Mwangi', base: 'wanjiku7', check: 'k', c: '#8E6CF0', put: 120 },
      { id: 'ot', i: 'O', name: 'Otieno Kamau', base: 'otieno1', check: '9', c: '#2BB3A3', put: 60 },
      { id: 'fa', i: 'F', name: 'Fatuma Ali', base: 'fatuma', check: '3', c: '#4F8CF7', put: 40 },
      { id: 'yu', i: 'Y', name: 'Yusuf Hassan', base: 'yusuf4', check: '2', c: '#E0697A', put: 30 },
    ];
    const ME = { i: 'A', c: '#2F6BFF', name: 'You', put: 80 };
    const picked = CONTACTS.filter(c => sel.includes(c.id));
    const members = [ME].concat(picked);
    const tot = members.reduce((s, m) => s + m.put, 0);
    const ICON = {
      pool: 'M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3v2a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6',
      cast: 'M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7M21 16v5h-5M21 21l-7-7',
    };
    const go = patch => {
      buzz(6);
      this.setState(patch);
    };
    const CONF = ['#FFC23F', '#2F6BFF', '#36C26A', '#FF5F3A', '#8E6CF0'];
    return {
      t,
      is: { form: !st.done, done: !!st.done },
      veil: !!st.veil,
      onName: e => {
        const v = (e && e.target ? e.target.value : '').slice(0, 30);
        if (v !== st.name) this.setState({ name: v });
      },
      nm: {
        ini: ini || '?',
        avBg,
        avFg: nt ? '#FFFFFF' : t.ink3,
        count: name.length + '/30',
        line: ok ? t.action : name ? t.line2 : 'transparent',
        glow: ok ? t.focus : t.shadow,
        hint: ok ? 'Looks good' : name ? 'At least 3 characters' : 'Members will see this name',
        hintC: ok ? t.green : t.ink3,
        hintW: ok ? '700' : '500',
      },
      kinds: [
        {
          id: 'pool',
          title: 'Contribution group',
          desc: 'Members pool money. Withdrawals need a majority vote.',
          tile: '#36C26A',
          icon: ICON.pool,
        },
        {
          id: 'cast',
          title: 'Broadcast group',
          desc: 'Send one payment split across everyone at once.',
          tile: '#2F6BFF',
          icon: ICON.cast,
        },
      ].map(k => {
        const on = kind === k.id;
        return Object.assign(k, {
          on: on ? 'true' : 'false',
          isOn: on,
          line: on ? t.action : 'transparent',
          bg: on ? t.selBg : t.surf,
          rBg: on ? t.action : 'transparent',
          rLine: on ? t.action : t.line2,
          go: () => go({ kind: k.id }),
        });
      }),
      pool: kind === 'pool',
      powers: [
        ['equal', 'Equal'],
        ['contrib', 'By contribution'],
      ].map(([id, label]) => ({
        label,
        on: power === id ? 'true' : 'false',
        fg: power === id ? t.ink : t.ink3,
        go: () => go({ power: id }),
      })),
      segMove: power === 'equal' ? 'translateX(0)' : 'translateX(100%)',
      powerDesc: power === 'equal' ? 'Everyone gets one equal vote' : 'Power follows what each person put in',
      pbar: members.map(m => {
        const share = power === 'equal' ? 1 / members.length : m.put / tot;
        return { name: m.name.split(' ')[0], c: m.c, g: (share * 100).toFixed(2), pct: Math.round(share * 100) + '%' };
      }),
      pickedLabel: members.length === 1 ? 'Just you so far' : members.length + ' founding members',
      chips: members.map(m => ({
        i: m.i,
        c: m.c,
        label: m.name === 'You' ? 'You' : m.name.split(' ')[0],
        you: m.name === 'You',
      })),
      people: CONTACTS.map((c, i) => {
        const on = sel.includes(c.id);
        return Object.assign({}, c, {
          on: on ? 'true' : 'false',
          isOn: on,
          sep: i === 0 ? '0' : '1px solid ' + t.sep,
          bg: on ? t.rowOn : 'transparent',
          rBg: on ? t.action : 'transparent',
          rLine: on ? t.action : t.line2,
          go: () => go({ sel: on ? sel.filter(x => x !== c.id) : sel.concat(c.id) }),
        });
      }),
      cta: ok
        ? { dis: 'false', bg: t.action, fg: '#FFFFFF', label: 'Create group' }
        : { dis: 'true', bg: t.surf2, fg: t.ink3, label: 'Create group' },
      create: () => {
        if (!ok) {
          buzz([12, 50, 12]);
          try {
            this.root.getElementById('gname').focus();
          } catch (e) {}
          this.setState({ name: name });
          return;
        }
        buzz(10);
        this.setState({ veil: true });
        clearTimeout(this.t1);
        this.t1 = setTimeout(() => {
          buzz([10, 40, 18]);
          this.setState({ veil: false, done: true });
        }, 1400);
      },
      done: {
        name: nt,
        sub:
          (kind === 'pool' ? 'Contribution group' : 'Broadcast group') +
          ' · ' +
          members.length +
          (members.length === 1 ? ' founding member' : ' founding members'),
      },
      confetti: st.done
        ? Array.from({ length: 26 }, (_, i) => ({
            x: ((i * 37) % 100) + '%',
            c: CONF[i % CONF.length],
            d: (i % 9) * 70 + 'ms',
            dx: ((i * 53) % 120) - 60 + 'px',
            r: ((i * 97) % 720) - 360 + 'deg',
          }))
        : [],
      isExample: power === 'contrib',
      tip: !!st.tip,
      openGroup: () => {
        buzz(8);
        clearTimeout(this.t2);
        this.setState({ tip: true });
        this.t2 = setTimeout(() => this.setState({ tip: false }), 1800);
      },
      reset: () => {
        buzz(6);
        try {
          const el = this.root.getElementById('gname');
          if (el) el.value = '';
        } catch (e) {}
        this.setState({ done: false, name: '', kind: 'pool', power: 'equal', sel: [] });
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
          {v.is.form && (
            <>
              <div style={{ flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}>
                <div style={{ flex: 'none', padding: '4px 8px 0' }}>
                  {' '}
                  <button
                    className="press"
                    onClick={v.reset}
                    aria-label="Back to groups"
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
                    {'Groups'}
                  </button>{' '}
                </div>
                <div
                  className="scr"
                  style={{
                    flex: '1',
                    minHeight: '0',
                    overflow: 'auto',
                    padding: '2px 16px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <h1
                    style={{
                      margin: '0 4px 6px',
                      fontSize: '30px',
                      fontWeight: '800',
                      letterSpacing: '-.8px',
                      lineHeight: '1.1',
                    }}
                  >
                    {'New group'}
                  </h1>
                  <label htmlFor="gname" className="lbl" style={{ color: v.t.ink3 }}>
                    {'Name'}
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      height: '64px',
                      padding: '0 14px 0 10px',
                      borderRadius: '20px',
                      background: v.t.surf,
                      border: `2px solid ${v.nm.line}`,
                      boxShadow: v.nm.glow,
                      transition: 'border-color .25s, box-shadow .25s',
                    }}
                  >
                    <span
                      className="av gav"
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '14px',
                        fontSize: '16px',
                        background: v.nm.avBg,
                        color: v.nm.avFg,
                      }}
                    >
                      {v.nm.ini}
                    </span>
                    <input
                      id="gname"
                      className="nameIn"
                      type="text"
                      maxLength={30}
                      autoComplete="off"
                      placeholder="e.g. Kakuma Traders Chama"
                      onInput={v.onName}
                      style={{ color: v.t.ink }}
                    />
                    <span
                      className="num"
                      style={{ flex: 'none', fontSize: '12px', fontWeight: '700', color: v.t.ink3 }}
                    >
                      {v.nm.count}
                    </span>
                  </div>
                  <span
                    role="status"
                    aria-live="polite"
                    style={{ margin: '0 4px', fontSize: '12.5px', fontWeight: v.nm.hintW, color: v.nm.hintC }}
                  >
                    {v.nm.hint}
                  </span>
                  <span className="lbl" style={{ marginTop: '10px', color: v.t.ink3 }}>
                    {'What is it for?'}
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="What is it for?"
                    style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                  >
                    {v.kinds.map((k, i) => (
                      <Fragment key={i}>
                        <button
                          className="press opt"
                          role="radio"
                          aria-checked={k.on}
                          onClick={k.go}
                          style={{ border: `2px solid ${k.line}`, background: k.bg, color: v.t.ink }}
                        >
                          {' '}
                          <span className="ic" style={{ background: k.tile }}>
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d={k.icon}></path>
                            </svg>
                          </span>{' '}
                          <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <b style={{ fontSize: '15.5px' }}>{k.title}</b>
                            <span style={{ fontSize: '13px', lineHeight: '1.4', color: v.t.ink2 }}>{k.desc}</span>
                          </span>{' '}
                          <span className="radio" style={{ background: k.rBg, border: `2px solid ${k.rLine}` }}>
                            {k.isOn && (
                              <>
                                <svg
                                  className="tick"
                                  width="12"
                                  height="12"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#fff"
                                  strokeWidth="3.6"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                                </svg>
                              </>
                            )}
                          </span>{' '}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  {v.pool && (
                    <>
                      <div
                        className="reveal"
                        style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}
                      >
                        <span className="lbl" style={{ color: v.t.ink3 }}>
                          {'Voting power'}
                        </span>
                        <div
                          style={{
                            padding: '14px',
                            borderRadius: '20px',
                            background: v.t.surf,
                            boxShadow: v.t.shadow,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px',
                          }}
                        >
                          <div
                            role="radiogroup"
                            aria-label="Voting power"
                            style={{
                              position: 'relative',
                              display: 'grid',
                              gridTemplateColumns: '1fr 1fr',
                              padding: '3px',
                              borderRadius: '12px',
                              background: v.t.surf2,
                            }}
                          >
                            <span
                              style={{
                                position: 'absolute',
                                top: '3px',
                                bottom: '3px',
                                left: '3px',
                                width: 'calc(50% - 3px)',
                                borderRadius: '9px',
                                background: v.t.segOn,
                                boxShadow: v.t.segShadow,
                                transform: v.segMove,
                                transition: 'transform .45s cubic-bezier(.34,1.3,.64,1)',
                              }}
                            ></span>
                            {v.powers.map((p, i) => (
                              <Fragment key={i}>
                                <button
                                  role="radio"
                                  aria-checked={p.on}
                                  onClick={p.go}
                                  style={{
                                    position: 'relative',
                                    zIndex: '1',
                                    height: '36px',
                                    border: '0',
                                    background: 'transparent',
                                    color: p.fg,
                                    font: 'inherit',
                                    fontSize: '14px',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                  }}
                                >
                                  {p.label}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                          <span style={{ fontSize: '13.5px', color: v.t.ink2 }}>{v.powerDesc}</span>
                          {v.isExample && (
                            <>
                              <span className="reveal" style={{ fontSize: '12px', fontWeight: '700', color: v.t.ink3 }}>
                                {'Example, once people have paid in:'}
                              </span>
                            </>
                          )}
                          <div className="pbar" aria-hidden="true">
                            {v.pbar.map((b, i) => (
                              <Fragment key={i}>
                                <i style={{ flexGrow: b.g, background: b.c }}></i>
                              </Fragment>
                            ))}
                          </div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 12px' }}>
                            {v.pbar.map((b, i) => (
                              <Fragment key={i}>
                                <span
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px',
                                    fontSize: '12px',
                                    color: v.t.ink3,
                                  }}
                                >
                                  <i
                                    style={{ width: '8px', height: '8px', borderRadius: '999px', background: b.c }}
                                  ></i>
                                  {b.name}{' '}
                                  <b className="num" style={{ color: v.t.ink2 }}>
                                    {b.pct}
                                  </b>
                                </span>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      margin: '12px 4px 0',
                    }}
                  >
                    <span className="lbl" style={{ margin: '0', color: v.t.ink3 }}>
                      {'Add members from contacts'}
                    </span>
                    <span className="num" style={{ fontSize: '12.5px', fontWeight: '700', color: v.t.blue }}>
                      {v.pickedLabel}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '8px',
                      overflowX: 'auto',
                      scrollbarWidth: 'none',
                      padding: '2px 0 4px',
                    }}
                  >
                    {v.chips.map((c, i) => (
                      <Fragment key={i}>
                        <span
                          className="chipIn"
                          style={{
                            flex: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            height: '34px',
                            padding: '0 12px 0 3px',
                            borderRadius: '999px',
                            background: v.t.surf,
                            boxShadow: v.t.shadow,
                            fontSize: '13px',
                            fontWeight: '700',
                          }}
                        >
                          <span
                            className="av"
                            style={{ width: '28px', height: '28px', fontSize: '11px', background: c.c }}
                          >
                            {c.i}
                          </span>
                          {c.label}
                          {c.you && (
                            <>
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke={v.t.ink3}
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                aria-label="Always included"
                              >
                                <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                                <path d="M8 11V8a4 4 0 0 1 8 0v3"></path>
                              </svg>
                            </>
                          )}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                  <div
                    style={{ borderRadius: '20px', background: v.t.surf, boxShadow: v.t.shadow, overflow: 'hidden' }}
                  >
                    {' '}
                    {v.people.map((p, i) => (
                      <Fragment key={i}>
                        {' '}
                        <button
                          className="press"
                          role="checkbox"
                          aria-checked={p.on}
                          onClick={p.go}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            width: '100%',
                            padding: '11px 14px',
                            border: '0',
                            borderTop: p.sep,
                            background: p.bg,
                            color: v.t.ink,
                            font: 'inherit',
                            textAlign: 'left',
                          }}
                        >
                          <span
                            className="av"
                            style={{ width: '40px', height: '40px', fontSize: '15px', background: p.c }}
                          >
                            {p.i}
                          </span>
                          <span
                            style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}
                          >
                            <b style={{ fontSize: '15px' }}>{p.name}</b>
                            <span className="mono" style={{ fontSize: '12px', color: v.t.ink3 }}>
                              {p.base}
                              <span style={{ color: v.t.green }}>{p.check}</span>
                            </span>
                          </span>
                          <span className="radio" style={{ background: p.rBg, border: `2px solid ${p.rLine}` }}>
                            {p.isOn && (
                              <>
                                <svg
                                  className="tick"
                                  width="12"
                                  height="12"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#fff"
                                  strokeWidth="3.6"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                                </svg>
                              </>
                            )}
                          </span>
                        </button>{' '}
                      </Fragment>
                    ))}{' '}
                  </div>
                  <span style={{ margin: '4px 4px 0', fontSize: '12.5px', lineHeight: '1.45', color: v.t.ink3 }}>
                    {'You (always included) plus the contacts you pick become founding members.'}
                  </span>
                </div>
                <div style={{ flex: 'none', padding: '10px 16px 28px', borderTop: `1px solid ${v.t.sep}` }}>
                  {' '}
                  <button
                    className="press"
                    onClick={v.create}
                    aria-disabled={v.cta.dis}
                    style={{
                      width: '100%',
                      height: '56px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.cta.bg,
                      color: v.cta.fg,
                      font: 'inherit',
                      fontSize: '16px',
                      fontWeight: '700',
                    }}
                  >
                    {v.cta.label}
                  </button>{' '}
                </div>
              </div>
            </>
          )}
          {v.is.done && (
            <>
              <div
                className="pgF"
                style={{ position: 'relative', flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}
              >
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
                  style={{
                    flex: '1',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    padding: '0 26px',
                    textAlign: 'center',
                  }}
                >
                  <span
                    className="badge av"
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '30px',
                      fontSize: '32px',
                      background: v.nm.avBg,
                      boxShadow: '0 16px 40px rgba(0,0,0,.25)',
                    }}
                  >
                    {v.nm.ini}
                  </span>
                  <h1
                    className="rise"
                    style={{
                      animationDelay: '.2s',
                      margin: '10px 0 0',
                      fontSize: '28px',
                      fontWeight: '800',
                      letterSpacing: '-.6px',
                    }}
                  >
                    {v.done.name}
                  </h1>
                  <span
                    className="rise"
                    style={{ animationDelay: '.3s', fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}
                  >
                    {v.done.sub}
                  </span>
                  <div className="rise" style={{ animationDelay: '.4s', display: 'flex', marginTop: '6px' }}>
                    {v.chips.map((c, i) => (
                      <Fragment key={i}>
                        <span
                          className="av"
                          style={{
                            width: '36px',
                            height: '36px',
                            fontSize: '12px',
                            marginLeft: '-8px',
                            border: `2.5px solid ${v.t.bg}`,
                            background: c.c,
                          }}
                        >
                          {c.i}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div
                  style={{
                    flex: 'none',
                    padding: '10px 16px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  {v.tip && (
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
                        {'Opens the new group’s page'}
                      </span>
                    </>
                  )}
                  <button
                    className="press"
                    onClick={v.openGroup}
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
                    {'Open group'}
                  </button>
                  <button
                    className="press"
                    onClick={v.reset}
                    style={{
                      height: '48px',
                      borderRadius: '999px',
                      border: '0',
                      background: 'transparent',
                      color: v.t.ink2,
                      font: 'inherit',
                      fontSize: '15px',
                      fontWeight: '700',
                    }}
                  >
                    {'Make another'}
                  </button>
                </div>
              </div>
            </>
          )}
          {v.veil && (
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
                  <span className="spin" style={{ color: v.t.action }}></span>
                  <b style={{ fontSize: '16px' }}>{'Creating group…'}</b>
                </div>
              </div>
            </>
          )}
        </div>
      </>
    );
  }
}

export default GroupNew;
