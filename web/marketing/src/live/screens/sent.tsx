// @ts-nocheck
// Generated from the Sent board in the JamiiPay design canvas. Change the board, not this file.
import { Component, Fragment } from 'react';
import { Board } from '../Board';

export const css = `a{color:#7FA6FF}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1);cursor:pointer}
.press:active{transform:scale(.94);transition-duration:.08s}
@keyframes c1{0%{transform:translate(0,-40px) rotate(0)}100%{transform:translate(-70px,880px) rotate(560deg);opacity:.3}}
@keyframes c2{0%{transform:translate(0,-40px) rotate(0)}100%{transform:translate(60px,880px) rotate(-460deg);opacity:.3}}
@keyframes c3{0%{transform:translate(0,-40px) rotate(0)}100%{transform:translate(12px,880px) rotate(720deg);opacity:.3}}
.c1{animation:c1 2.8s cubic-bezier(.3,.1,.6,1) both}.c2{animation:c2 2.8s cubic-bezier(.3,.1,.6,1) both}.c3{animation:c3 2.8s cubic-bezier(.3,.1,.6,1) both}
@keyframes draw{to{stroke-dashoffset:0}}
.draw{stroke-dasharray:48;stroke-dashoffset:48;animation:draw .6s .2s cubic-bezier(.65,0,.35,1) forwards}
@keyframes pop{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.1);opacity:1}100%{transform:scale(1);opacity:1}}
.pop{animation:pop .6s cubic-bezier(.34,1.56,.64,1) both}
@keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.rise{animation:rise .5s cubic-bezier(.2,.8,.2,1) both}
@media (prefers-reduced-motion:reduce){.c1,.c2,.c3{display:none}.pop,.rise{animation:none}.draw{animation:none;stroke-dashoffset:0}}
.rise{box-sizing:border-box}`;

class Dark extends Board {
  componentDidMount() {
    this.count();
  }
  componentWillUnmount() {
    clearInterval(this.tm);
  }
  count() {
    clearInterval(this.tm);
    let f = 0;
    this.setState({ f: 0 });
    this.tm = setInterval(() => {
      f++;
      this.setState({ f });
      if (f >= 20) clearInterval(this.tm);
    }, 30);
  }
  renderVals() {
    const run = (this.state && this.state.run) || 0;
    const f = this.state && this.state.f != null ? this.state.f : 20;
    const e = 1 - Math.pow(1 - f / 20, 3);
    const to = this.props.data || {
      name: 'James',
      base: 'jkl4h',
      check: 'k',
      amount: 25,
      gets: '$24.96',
      left: '$1,215.50',
    };
    const colors = ['#FF5F3A', '#FFC23F', '#36C26A', '#2F6BFF', '#7FA6FF', '#FFFFFF', '#FF8A3D'];
    const bits = [];
    for (let i = 0; i < 46; i++) {
      const ribbon = i % 3 !== 0;
      bits.push({
        cls: 'c' + ((i % 3) + 1),
        left: ((i * 37 + 11) % 100) + '%',
        w: ribbon ? '7px' : '9px',
        h: ribbon ? 12 + (i % 4) * 3 + 'px' : '9px',
        r: ribbon ? '2px' : '999px',
        color: colors[i % colors.length],
        delay: ((i % 9) * 0.07).toFixed(2) + 's',
        dur: (2.3 + (i % 5) * 0.25).toFixed(2) + 's',
      });
    }
    return {
      to,
      bits,
      even: run % 2 === 0,
      odd: run % 2 === 1,
      amount: '$' + (to.amount * e).toFixed(2),
      replay: () => {
        this.setState({ run: run + 1 });
        this.count();
      },
    };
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
            background: 'radial-gradient(120% 55% at 50% 18%, #123A2C 0%, #000000 62%)',
            color: '#F5F5F7',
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
              padding: '52px 24px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '20px',
              textAlign: 'center',
              position: 'relative',
            }}
          >
            <div
              className="pop"
              style={{
                width: '104px',
                height: '104px',
                borderRadius: '999px',
                background: '#36C26A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 0 14px rgba(54,194,106,.16), 0 16px 44px rgba(54,194,106,.4)',
              }}
            >
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#062012"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path className="draw" d="M5 12.5l4.5 4.5L19 7.5"></path>
              </svg>
            </div>
            <div
              className="rise"
              style={{ display: 'flex', flexDirection: 'column', gap: '6px', animationDelay: '.25s' }}
            >
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#5FDB8E' }}>{'Sent'}</span>
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                  fontWeight: '800',
                  fontSize: '52px',
                  letterSpacing: '-1.6px',
                  lineHeight: '1',
                }}
              >
                {v.amount}
              </span>
              <span style={{ fontSize: '15px', color: '#A9A9B4' }}>
                {'to '}
                {v.to.name}
                {' · '}
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', color: '#F5F5F7' }}>
                  {v.to.base}
                  <span style={{ color: '#5FDB8E' }}>{v.to.check}</span>
                </span>
              </span>
            </div>
            <div
              className="rise"
              style={{
                animationDelay: '.45s',
                width: '100%',
                background: '#121214',
                borderRadius: '20px',
                padding: '4px 18px',
                textAlign: 'left',
              }}
            >
              {' '}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '13px 0',
                  borderBottom: '1px solid rgba(255,255,255,.06)',
                  fontSize: '14px',
                }}
              >
                <span style={{ color: '#8B8B96' }}>
                  {v.to.name}
                  {' receives'}
                </span>
                <span style={{ fontWeight: '600' }}>{v.to.gets}</span>
              </div>{' '}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '13px 0',
                  borderBottom: '1px solid rgba(255,255,255,.06)',
                  fontSize: '14px',
                }}
              >
                <span style={{ color: '#8B8B96' }}>{'Fee'}</span>
                <span style={{ fontWeight: '600' }}>{'$0.04'}</span>
              </div>{' '}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '13px 0',
                  borderBottom: '1px solid rgba(255,255,255,.06)',
                  fontSize: '14px',
                }}
              >
                <span style={{ color: '#8B8B96' }}>{'When'}</span>
                <span style={{ fontWeight: '600' }}>{'Today, 2:14 pm'}</span>
              </div>{' '}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '13px 0', fontSize: '14px' }}>
                <span style={{ color: '#8B8B96' }}>{'Your new balance'}</span>
                <span style={{ fontWeight: '600' }}>{v.to.left}</span>
              </div>{' '}
            </div>
          </div>
          <div
            style={{
              padding: '8px 20px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              position: 'relative',
            }}
          >
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className="press"
                style={{
                  flex: '1',
                  height: '54px',
                  borderRadius: '999px',
                  background: 'transparent',
                  border: '1.5px solid rgba(255,255,255,.18)',
                  color: '#F5F5F7',
                  font: "700 15px 'Plus Jakarta Sans Variable', sans-serif",
                }}
              >
                {'Share receipt'}
              </button>
              <button
                className="press"
                style={{
                  flex: '1',
                  height: '54px',
                  border: '0',
                  borderRadius: '999px',
                  background: '#2F6BFF',
                  color: '#fff',
                  font: "700 15px 'Plus Jakarta Sans Variable', sans-serif",
                }}
              >
                {'Done'}
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }
}

class Light extends Board {
  componentDidMount() {
    this.count();
  }
  componentWillUnmount() {
    clearInterval(this.tm);
  }
  count() {
    clearInterval(this.tm);
    let f = 0;
    this.setState({ f: 0 });
    this.tm = setInterval(() => {
      f++;
      this.setState({ f });
      if (f >= 20) clearInterval(this.tm);
    }, 30);
  }
  renderVals() {
    const run = (this.state && this.state.run) || 0;
    const f = this.state && this.state.f != null ? this.state.f : 20;
    const e = 1 - Math.pow(1 - f / 20, 3);
    const to = this.props.data || {
      name: 'James',
      base: 'jkl4h',
      check: 'k',
      amount: 25,
      gets: '$24.96',
      left: '$1,215.50',
    };
    const colors = ['#FF5F3A', '#C77D00', '#36C26A', '#1F5BD8', '#1F5BD8', '#FFFFFF', '#FF8A3D'];
    const bits = [];
    for (let i = 0; i < 46; i++) {
      const ribbon = i % 3 !== 0;
      bits.push({
        cls: 'c' + ((i % 3) + 1),
        left: ((i * 37 + 11) % 100) + '%',
        w: ribbon ? '7px' : '9px',
        h: ribbon ? 12 + (i % 4) * 3 + 'px' : '9px',
        r: ribbon ? '2px' : '999px',
        color: colors[i % colors.length],
        delay: ((i % 9) * 0.07).toFixed(2) + 's',
        dur: (2.3 + (i % 5) * 0.25).toFixed(2) + 's',
      });
    }
    return {
      to,
      bits,
      even: run % 2 === 0,
      odd: run % 2 === 1,
      amount: '$' + (to.amount * e).toFixed(2),
      replay: () => {
        this.setState({ run: run + 1 });
        this.count();
      },
    };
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
            background: 'radial-gradient(120% 55% at 50% 18%, #DDF3E6 0%, #F4F5F7 62%)',
            color: '#0B0B0F',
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
              padding: '52px 24px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '20px',
              textAlign: 'center',
              position: 'relative',
            }}
          >
            <div
              className="pop"
              style={{
                width: '104px',
                height: '104px',
                borderRadius: '999px',
                background: '#36C26A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 0 14px rgba(54,194,106,.16), 0 16px 44px rgba(54,194,106,.4)',
              }}
            >
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#062012"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path className="draw" d="M5 12.5l4.5 4.5L19 7.5"></path>
              </svg>
            </div>
            <div
              className="rise"
              style={{ display: 'flex', flexDirection: 'column', gap: '6px', animationDelay: '.25s' }}
            >
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#12803F' }}>{'Sent'}</span>
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                  fontWeight: '800',
                  fontSize: '52px',
                  letterSpacing: '-1.6px',
                  lineHeight: '1',
                }}
              >
                {v.amount}
              </span>
              <span style={{ fontSize: '15px', color: '#4B4F5C' }}>
                {'to '}
                {v.to.name}
                {' · '}
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', color: '#0B0B0F' }}>
                  {v.to.base}
                  <span style={{ color: '#12803F' }}>{v.to.check}</span>
                </span>
              </span>
            </div>
            <div
              className="rise"
              style={{
                animationDelay: '.45s',
                width: '100%',
                background: '#FFFFFF',
                borderRadius: '20px',
                padding: '4px 18px',
                textAlign: 'left',
              }}
            >
              {' '}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '13px 0',
                  borderBottom: '1px solid rgba(11,11,15,.06)',
                  fontSize: '14px',
                }}
              >
                <span style={{ color: '#626775' }}>
                  {v.to.name}
                  {' receives'}
                </span>
                <span style={{ fontWeight: '600' }}>{v.to.gets}</span>
              </div>{' '}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '13px 0',
                  borderBottom: '1px solid rgba(11,11,15,.06)',
                  fontSize: '14px',
                }}
              >
                <span style={{ color: '#626775' }}>{'Fee'}</span>
                <span style={{ fontWeight: '600' }}>{'$0.04'}</span>
              </div>{' '}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '13px 0',
                  borderBottom: '1px solid rgba(11,11,15,.06)',
                  fontSize: '14px',
                }}
              >
                <span style={{ color: '#626775' }}>{'When'}</span>
                <span style={{ fontWeight: '600' }}>{'Today, 2:14 pm'}</span>
              </div>{' '}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '13px 0', fontSize: '14px' }}>
                <span style={{ color: '#626775' }}>{'Your new balance'}</span>
                <span style={{ fontWeight: '600' }}>{v.to.left}</span>
              </div>{' '}
            </div>
          </div>
          <div
            style={{
              padding: '8px 20px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              position: 'relative',
            }}
          >
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className="press"
                style={{
                  flex: '1',
                  height: '54px',
                  borderRadius: '999px',
                  background: 'transparent',
                  border: '1.5px solid rgba(11,11,15,.18)',
                  color: '#0B0B0F',
                  font: "700 15px 'Plus Jakarta Sans Variable', sans-serif",
                }}
              >
                {'Share receipt'}
              </button>
              <button
                className="press"
                style={{
                  flex: '1',
                  height: '54px',
                  border: '0',
                  borderRadius: '999px',
                  background: '#1F5BD8',
                  color: '#fff',
                  font: "700 15px 'Plus Jakarta Sans Variable', sans-serif",
                }}
              >
                {'Done'}
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }
}

class Sent extends Component {
  render() {
    return this.props.theme === 'light' ? <Light {...this.props} /> : <Dark {...this.props} />;
  }
}

export default Sent;
