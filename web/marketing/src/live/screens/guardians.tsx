// @ts-nocheck
// Generated from the Guardians board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1),background-color .3s,color .3s,opacity .3s;cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.96);transition-duration:.08s}
.opt{width:100%;border-radius:22px;box-sizing:border-box;padding:14px 16px;display:flex;align-items:center;gap:14px;font:inherit;text-align:left;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.34,1.56,.64,1),border-color .3s ease,background-color .3s ease}
.opt:active{transform:scale(.97);transition-duration:.08s}
.ic{flex:none;width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 -1px 0 rgba(0,0,0,.12),inset 0 1px 0 rgba(255,255,255,.22)}
.tick{flex:none;width:26px;height:26px;border-radius:999px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;transition:background-color .25s,border-color .25s}
.pop{animation:pop .45s cubic-bezier(.34,1.56,.64,1) both}
@keyframes pop{from{transform:scale(0) rotate(-25deg)}to{transform:none}}
.slot{flex:1;height:64px;border-radius:18px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;transition:border-color .3s,background-color .3s}
.land{animation:land .55s cubic-bezier(.34,1.56,.64,1) both}
@keyframes land{from{transform:translateY(-14px) scale(.6);opacity:0}to{transform:none;opacity:1}}
.cardIn{animation:cardIn .5s cubic-bezier(.2,.8,.2,1) both}
@keyframes cardIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.fade{animation:fade .3s ease both}
@keyframes fade{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}
@keyframes dim{from{opacity:0}to{opacity:1}}
.dim{animation:dim .25s ease both}
.veil{animation:veil .5s cubic-bezier(.34,1.56,.64,1) both}
@keyframes veil{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}
.spin{width:40px;height:40px;box-sizing:border-box;border-radius:999px;border:3.5px solid currentColor;border-right-color:transparent;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.dck{stroke-dasharray:30;stroke-dashoffset:30;animation:dck .45s .1s cubic-bezier(.65,0,.35,1) forwards}
@keyframes dck{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.pop,.land,.cardIn,.fade,.dim,.veil{animation:none}.dck{animation:none;stroke-dashoffset:0}.press,.opt{transition:none}}`;

class Guardians extends Board {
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
          selEdge: 'rgba(31,91,216,.55)',
          slotBg: '#F4F5F7',
          footLine: 'rgba(11,22,48,.06)',
          scrim: 'rgba(11,11,15,.35)',
          grey: '#8E8E93',
          shadow: '0 1px 2px rgba(11,22,48,.06), 0 8px 24px rgba(11,22,48,.05)',
          stepOn: '#1F5BD8',
          stepOff: '#D5D8E0',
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
          selEdge: 'rgba(127,166,255,.6)',
          slotBg: '#0A0A0C',
          footLine: 'rgba(255,255,255,.06)',
          scrim: 'rgba(0,0,0,.7)',
          grey: '#6E6E76',
          shadow: 'none',
          stepOn: '#2F6BFF',
          stepOff: '#2A2A30',
        };
    const buzz = p => {};
    const O = [
      {
        id: 'device',
        title: 'Another device',
        desc: 'A tablet or second phone you own',
        tile: '#2F6BFF',
        d: 'M6.5 3h11A1.5 1.5 0 0 1 19 4.5v15a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-15A1.5 1.5 0 0 1 6.5 3zM11 18h2',
      },
      {
        id: 'printed_code',
        title: 'A printed code',
        desc: 'Keep it somewhere safe, or with someone you trust',
        tile: '#FF5F3A',
        d: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5',
      },
      {
        id: 'institutional',
        title: 'Jamii Pay',
        desc: 'We verify you, then wait 48 hours before helping',
        tile: '#36C26A',
        d: 'M3 10l9-6 9 6M5.5 10v8M10 10v8M14 10v8M18.5 10v8M3 20.5h18',
      },
      {
        id: 'trusted_person',
        title: 'Someone you trust',
        desc: 'A friend or family member using Jamii Pay',
        tile: t.grey,
        d: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.6M18.5 14a6 6 0 0 1 3 6',
        optional: true,
      },
    ];
    // Order picked, so the slots fill in the order you tap.
    const picked = st.picked || ['device', 'printed_code', 'institutional'];
    const n = picked.length;
    const veilS = st.veil || 0; // 0 none, 1 creating, 2 done
    const toggle = id => {
      const on = picked.includes(id);
      buzz(on ? 6 : 12);
      this.setState({ picked: on ? picked.filter(x => x !== id) : picked.concat([id]) });
    };
    const byId = id => O.find(o => o.id === id);
    const slotCount = Math.max(3, n);
    const slots = Array.from({ length: slotCount }, (_, i) => {
      const o = picked[i] ? byId(picked[i]) : null;
      return o
        ? {
            full: true,
            empty: false,
            tile: o.tile,
            glyph: '#FFFFFF',
            d: o.d,
            style: 'solid',
            line: 'transparent',
            bg: t.slotBg,
          }
        : { full: false, empty: true, tile: '', glyph: '', d: '', style: 'dashed', line: t.line2, bg: 'transparent' };
    });
    const words = ['zero', 'one', 'two', 'three', 'four'];
    const ok = n >= 3;
    return {
      t,
      slots,
      steps: [0, 1, 2, 3, 4].map(() => ({ c: t.stepOn })),
      summary: ok
        ? { title: n === 3 ? 'Three chosen' : 'Four chosen, extra safe', color: t.green }
        : { title: n + ' of 3 chosen', color: t.ink },
      opts: O.map((o, i) => {
        const on = picked.includes(o.id);
        return {
          title: o.title,
          desc: o.desc,
          tile: o.tile,
          glyph: '#FFFFFF',
          d: o.d,
          optional: !!o.optional,
          on: String(on),
          isOn: on,
          edge: on ? t.selEdge : 'transparent',
          tickBg: on ? t.action : 'transparent',
          tickLine: on ? t.action : t.line2,
          delay: i * 50 + 'ms',
          go: () => toggle(o.id),
        };
      }),
      need: { on: !ok, text: 'Pick ' + words[3 - n] + ' more to continue' },
      btn: ok
        ? { label: 'Confirm these ' + words[n], bg: t.action, fg: '#FFFFFF', dis: 'false' }
        : { label: 'Confirm these three', bg: t.surf2, fg: t.ink3, dis: 'true' },
      confirm: () => {
        if (!ok) {
          buzz([12, 50, 12]);
          return;
        }
        buzz(14);
        clearTimeout(this.t1);
        clearTimeout(this.t2);
        this.setState({ veil: 1 });
        this.t1 = setTimeout(() => {
          buzz([10, 40, 18]);
          this.setState({ veil: 2 });
        }, 1800);
        this.t2 = setTimeout(() => this.setState({ veil: 0 }), 3200);
      },
      veil: {
        on: !!veilS,
        busy: veilS === 1,
        done: veilS === 2,
        title: veilS === 2 ? 'Wallet created' : 'Creating wallet…',
        sub: veilS === 2 ? 'Taking you to your wallet' : 'Keep the app open. This takes a few seconds.',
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
          <div style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '10px', padding: '4px 20px 0 10px' }}>
            <button
              className="press"
              aria-label="Back"
              style={{
                flex: 'none',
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
            <div
              role="progressbar"
              aria-label="Step 5 of 5"
              aria-valuemin="1"
              aria-valuemax="5"
              aria-valuenow="5"
              style={{ flex: '1', display: 'flex', gap: '5px' }}
            >
              {v.steps.map((s, i) => (
                <Fragment key={i}>
                  <span style={{ flex: '1', height: '4px', borderRadius: '999px', background: s.c }}></span>
                </Fragment>
              ))}
            </div>
            <span style={{ flex: 'none', fontSize: '12.5px', fontWeight: '700', color: v.t.ink3 }}>{'5 of 5'}</span>
          </div>
          <div
            className="scr"
            style={{
              flex: '1',
              overflow: 'auto',
              padding: '14px 20px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: '700', color: v.t.blue }}>{'Recovery'}</span>
              <h1
                style={{ margin: '0', fontWeight: '800', fontSize: '30px', letterSpacing: '-.8px', lineHeight: '1.12' }}
              >
                {'If you lose this phone'}
              </h1>
              <span style={{ fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}>
                {"Choose three ways to prove it's you. Any two of them can restore your money."}
              </span>
            </div>
            <section
              aria-label="Your chosen ways"
              style={{
                borderRadius: '22px',
                background: v.t.surf,
                boxShadow: v.t.shadow,
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', gap: '8px' }}>
                {v.slots.map((s, i) => (
                  <Fragment key={i}>
                    <span className="slot" style={{ border: `1.5px ${s.style} ${s.line}`, background: s.bg }}>
                      {' '}
                      {s.full && (
                        <>
                          <span
                            className="ic land"
                            style={{
                              width: '38px',
                              height: '38px',
                              borderRadius: '11px',
                              background: s.tile,
                              color: s.glyph,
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
                              <path d={s.d}></path>
                            </svg>
                          </span>
                        </>
                      )}{' '}
                      {s.empty && (
                        <>
                          <span style={{ fontSize: '20px', fontWeight: '600', color: v.t.ink3 }}>{'+'}</span>
                        </>
                      )}{' '}
                    </span>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                <span style={{ flex: '1', fontWeight: '700', color: v.summary.color }}>{v.summary.title}</span>
                <span style={{ color: v.t.ink3 }}>{'Any 2 restore your money'}</span>
              </div>
            </section>
            <div
              role="group"
              aria-label="Ways to prove it's you"
              style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              {v.opts.map((o, i) => (
                <Fragment key={i}>
                  <button
                    className="opt cardIn"
                    role="checkbox"
                    aria-checked={o.on}
                    onClick={o.go}
                    style={{
                      background: v.t.surf,
                      boxShadow: v.t.shadow,
                      border: `1.5px solid ${o.edge}`,
                      animationDelay: o.delay,
                    }}
                  >
                    {' '}
                    <span className="ic" style={{ background: o.tile, color: o.glyph }}>
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={o.d}></path>
                      </svg>
                    </span>{' '}
                    <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '16px',
                          fontWeight: '700',
                        }}
                      >
                        {o.title}
                        {o.optional && (
                          <>
                            <span
                              style={{
                                padding: '2px 8px',
                                borderRadius: '999px',
                                background: v.t.surf2,
                                color: v.t.ink3,
                                fontSize: '11px',
                                fontWeight: '700',
                              }}
                            >
                              {'Optional'}
                            </span>
                          </>
                        )}
                      </span>
                      <span style={{ fontSize: '13px', lineHeight: '1.4', color: v.t.ink2 }}>{o.desc}</span>
                    </span>{' '}
                    <span className="tick" style={{ background: o.tickBg, border: `2px solid ${o.tickLine}` }}>
                      {o.isOn && (
                        <>
                          <svg
                            className="pop"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="3.4"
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
            <p style={{ margin: '0 4px', fontSize: '12.5px', lineHeight: '1.5', color: v.t.ink3 }}>
              {"No one nearby to ask? That's fine. The first three work on their own."}
            </p>
          </div>
          <div
            style={{
              flex: 'none',
              padding: '10px 20px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              background: v.t.bg,
              borderTop: `1px solid ${v.t.footLine}`,
            }}
          >
            {v.need.on && (
              <>
                <span className="fade" role="status" style={{ alignSelf: 'center', fontSize: '13px', color: v.t.ink2 }}>
                  {v.need.text}
                </span>
              </>
            )}
            <button
              className="press"
              onClick={v.confirm}
              aria-disabled={v.btn.dis}
              style={{
                height: '56px',
                borderRadius: '999px',
                border: '0',
                background: v.btn.bg,
                color: v.btn.fg,
                font: 'inherit',
                fontSize: '16px',
                fontWeight: '700',
              }}
            >
              {v.btn.label}
            </button>
          </div>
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
                    width: '210px',
                    padding: '28px 18px 24px',
                    boxSizing: 'border-box',
                    borderRadius: '28px',
                    background: v.t.surf,
                    boxShadow: '0 20px 50px rgba(0,0,0,.35)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '16px',
                    textAlign: 'center',
                  }}
                >
                  {v.veil.busy && (
                    <>
                      <span className="spin" style={{ color: v.t.action }}></span>
                    </>
                  )}
                  {v.veil.done && (
                    <>
                      <svg
                        width="44"
                        height="44"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={v.t.green}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <path className="dck" d="M7.5 12.5l3 3 6-6.5"></path>
                      </svg>
                    </>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <b style={{ fontSize: '16px' }}>{v.veil.title}</b>
                    <span style={{ fontSize: '12.5px', lineHeight: '1.4', color: v.t.ink2 }}>{v.veil.sub}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </>
    );
  }
}

export default Guardians;
