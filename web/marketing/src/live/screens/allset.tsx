// @ts-nocheck
// Generated from the AllSet board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1);cursor:pointer}
.press:active{transform:scale(.94);transition-duration:.08s}
@keyframes c1{0%{transform:translate(0,-40px) rotate(0)}100%{transform:translate(-70px,880px) rotate(560deg);opacity:.3}}
@keyframes c2{0%{transform:translate(0,-40px) rotate(0)}100%{transform:translate(60px,880px) rotate(-460deg);opacity:.3}}
@keyframes c3{0%{transform:translate(0,-40px) rotate(0)}100%{transform:translate(12px,880px) rotate(720deg);opacity:.3}}
.c1{animation:c1 2.8s cubic-bezier(.3,.1,.6,1) both}.c2{animation:c2 2.8s cubic-bezier(.3,.1,.6,1) both}.c3{animation:c3 2.8s cubic-bezier(.3,.1,.6,1) both}
@keyframes draw{to{stroke-dashoffset:0}}
.draw{stroke-dasharray:48;stroke-dashoffset:48;animation:draw .6s .3s cubic-bezier(.65,0,.35,1) forwards}
@keyframes pop{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.1);opacity:1}100%{transform:scale(1);opacity:1}}
.pop{animation:pop .6s cubic-bezier(.34,1.56,.64,1) both}
@keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.rise{animation:rise .5s cubic-bezier(.2,.8,.2,1) both}
@media (prefers-reduced-motion:reduce){.c1,.c2,.c3{display:none}.pop,.rise{animation:none}.draw{animation:none;stroke-dashoffset:0}.press{transition:none}}
.rise{box-sizing:border-box}`;

class AllSet extends Board {
  renderVals() {
    const light = (this.props.theme ?? 'dark') === 'light';
    const t = light
      ? {
          bgGrad: 'radial-gradient(120% 60% at 50% 20%, #DCE6FB 0%, #F4F5F7 60%)',
          surf: '#FFFFFF',
          pill: '#ECEEF2',
          ink: '#0B0B0F',
          ink2: '#4B4F5C',
          ink3: '#626775',
          blue: '#1F5BD8',
          action: '#1F5BD8',
          green: '#12803F',
          greenBtn: '#1E9E4F',
          onGreen: '#FFFFFF',
          greenHalo: 'rgba(30,158,79,.14)',
          greenGlow: '0 12px 34px rgba(30,158,79,.35)',
          greenTile: 'rgba(18,128,63,.1)',
          blueTile: 'rgba(31,91,216,.1)',
          chipLine: 'rgba(31,91,216,.3)',
          outline: 'rgba(11,22,48,.18)',
          amber: '#9A6200',
          sep: 'rgba(11,22,48,.08)',
          shadow: '0 1px 2px rgba(11,22,48,.06), 0 8px 24px rgba(11,22,48,.05)',
        }
      : {
          bgGrad: 'radial-gradient(120% 60% at 50% 20%, #0F1D3D 0%, #000000 60%)',
          surf: '#121214',
          pill: '#121214',
          ink: '#F5F5F7',
          ink2: '#A9A9B4',
          ink3: '#8B8B96',
          blue: '#7FA6FF',
          action: '#2F6BFF',
          green: '#5FDB8E',
          greenBtn: '#36C26A',
          onGreen: '#062012',
          greenHalo: 'rgba(54,194,106,.16)',
          greenGlow: '0 12px 40px rgba(54,194,106,.45)',
          greenTile: 'rgba(54,194,106,.16)',
          blueTile: 'rgba(47,107,255,.18)',
          chipLine: 'rgba(127,166,255,.35)',
          outline: 'rgba(255,255,255,.18)',
          amber: '#FFC23F',
          sep: 'rgba(255,255,255,.06)',
          shadow: 'none',
        };
    const run = (this.state && this.state.run) || 0;
    // White confetti disappears on a light background, so light swaps it for gold.
    const colors = ['#FF5F3A', '#FFC23F', '#36C26A', '#2F6BFF', '#7FA6FF', light ? '#C8A96A' : '#FFFFFF', '#FF8A3D'];
    const bits = [];
    for (let i = 0; i < 46; i++) {
      const s = (i * 37 + 11) % 100,
        ribbon = i % 3 !== 0;
      bits.push({
        cls: 'c' + ((i % 3) + 1),
        left: s + '%',
        w: ribbon ? '7px' : '9px',
        h: ribbon ? 12 + (i % 4) * 3 + 'px' : '9px',
        r: ribbon ? '2px' : '999px',
        color: colors[i % colors.length],
        delay: ((i % 9) * 0.07).toFixed(2) + 's',
        dur: (2.3 + (i % 5) * 0.25).toFixed(2) + 's',
      });
    }
    return { t, bits, even: run % 2 === 0, odd: run % 2 === 1, replay: () => this.setState({ run: run + 1 }) };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <div
          style={{
            width: '390px',
            height: '844px',
            boxSizing: 'border-box',
            background: v.t.bgGrad,
            color: v.t.ink,
            fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <div
            style={{ position: 'absolute', inset: '0', pointerEvents: 'none', overflow: 'hidden' }}
            aria-hidden="true"
          >
            {' '}
            {v.even && (
              <>
                {' '}
                {v.bits.map((p, i) => (
                  <Fragment key={i}>
                    <span
                      className={p.cls}
                      style={{
                        position: 'absolute',
                        top: '0',
                        left: p.left,
                        width: p.w,
                        height: p.h,
                        borderRadius: p.r,
                        background: p.color,
                        animationDelay: p.delay,
                        animationDuration: p.dur,
                      }}
                    ></span>
                  </Fragment>
                ))}{' '}
              </>
            )}{' '}
            {v.odd && (
              <>
                {' '}
                {v.bits.map((p, i) => (
                  <Fragment key={i}>
                    <span
                      className={p.cls}
                      style={{
                        position: 'absolute',
                        top: '0',
                        left: p.left,
                        width: p.w,
                        height: p.h,
                        borderRadius: p.r,
                        background: p.color,
                        animationDelay: p.delay,
                        animationDuration: p.dur,
                      }}
                    ></span>
                  </Fragment>
                ))}{' '}
              </>
            )}{' '}
          </div>
          <div
            style={{ flex: 'none', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          ></div>
          <div
            style={{
              flex: '1',
              padding: '56px 24px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '22px',
              textAlign: 'center',
              position: 'relative',
            }}
          >
            <div
              className="pop"
              style={{
                width: '112px',
                height: '112px',
                borderRadius: '999px',
                background: v.t.greenHalo,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '999px',
                  background: v.t.greenBtn,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: v.t.greenGlow,
                }}
              >
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={v.t.onGreen}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path className="draw" d="M5 12.5l4.5 4.5L19 7.5"></path>
                </svg>
              </div>
            </div>
            <div
              className="rise"
              style={{ display: 'flex', flexDirection: 'column', gap: '10px', animationDelay: '.35s' }}
            >
              <h1
                style={{
                  margin: '0',
                  fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                  fontWeight: '800',
                  fontSize: '34px',
                  letterSpacing: '-.8px',
                  lineHeight: '1.05',
                }}
              >
                {"You're all set, Amina!"}
              </h1>
              <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}>
                {'Your wallet is ready. This is your payment name:'}
              </p>
            </div>
            <div
              className="pop"
              style={{
                animationDelay: '.6s',
                padding: '12px 20px',
                borderRadius: '999px',
                background: v.t.surf,
                border: `1.5px solid ${v.t.chipLine}`,
                boxShadow: v.t.shadow,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '22px',
                fontWeight: '700',
                letterSpacing: '.5px',
              }}
            >
              {'amina'}
              <span style={{ color: v.t.green }}>{'7'}</span>
            </div>
            <div
              className="rise"
              style={{
                animationDelay: '.8s',
                width: '100%',
                background: v.t.surf,
                boxShadow: v.t.shadow,
                borderRadius: '20px',
                padding: '6px 16px',
                textAlign: 'left',
              }}
            >
              {' '}
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  letterSpacing: '1.2px',
                  color: v.t.ink3,
                  padding: '12px 0 4px',
                }}
              >
                {"NEXT, WHEN YOU'RE READY"}
              </div>{' '}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 0',
                  borderBottom: `1px solid ${v.t.sep}`,
                }}
              >
                <span
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '999px',
                    background: v.t.greenTile,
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
                    stroke={v.t.green}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14"></path>
                    <path d="M5 12h14"></path>
                  </svg>
                </span>
                <div style={{ flex: '1' }}>
                  <div style={{ fontSize: '15px', fontWeight: '600' }}>{'Add money with M-Pesa'}</div>
                  <div style={{ fontSize: '13px', color: v.t.ink3 }}>{'Arrives in about 15 seconds'}</div>
                </div>
              </div>{' '}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0' }}>
                <span
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '999px',
                    background: v.t.blueTile,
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
                    stroke={v.t.blue}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3l8 3.5v5c0 4.5-3.4 8-8 9.5-4.6-1.5-8-5-8-9.5v-5z"></path>
                  </svg>
                </span>
                <div style={{ flex: '1' }}>
                  <div style={{ fontSize: '15px', fontWeight: '600' }}>{'Add 2 guardians'}</div>
                  <div style={{ fontSize: '13px', color: v.t.ink3 }}>{'So you never lose your wallet'}</div>
                </div>
              </div>{' '}
            </div>
          </div>
          <div
            style={{
              padding: '12px 20px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              position: 'relative',
            }}
          >
            <button
              className="press"
              style={{
                height: '56px',
                border: '0',
                borderRadius: '999px',
                background: v.t.action,
                color: '#fff',
                font: "700 16px 'Plus Jakarta Sans Variable', sans-serif",
              }}
            >
              {'Go to my wallet'}
            </button>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className="press"
                style={{
                  flex: '1',
                  height: '52px',
                  borderRadius: '999px',
                  background: 'transparent',
                  border: `1.5px solid ${v.t.outline}`,
                  color: v.t.ink,
                  font: "700 15px 'Plus Jakarta Sans Variable', sans-serif",
                }}
              >
                {'Share my name'}
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default AllSet;
