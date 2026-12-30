// @ts-nocheck
// Generated from the FirstOpen board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.glass{background:rgba(30,30,34,.55);backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);border:1px solid rgba(255,255,255,.1);box-shadow:0 12px 32px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.14)}
.glass-l{background:rgba(255,255,255,.72);backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);border:1px solid rgba(255,255,255,.9);box-shadow:0 10px 30px rgba(20,24,40,.14),inset 0 1px 0 #fff}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1);cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.94);transition-duration:.08s}
.pgF{animation:pgF .42s cubic-bezier(.2,.8,.2,1) both}
.pgB{animation:pgB .42s cubic-bezier(.2,.8,.2,1) both}
@keyframes pgF{from{opacity:0;transform:translateX(28px)}to{opacity:1;transform:none}}
@keyframes pgB{from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:none}}
.fadeUp{animation:fadeUp .6s cubic-bezier(.2,.8,.2,1) both}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.orbit{animation:spin 1.6s linear infinite;transform-origin:50% 50%}
.arc{animation:arc 1.6s ease-in-out infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes arc{0%{stroke-dasharray:24 441;stroke-dashoffset:0}50%{stroke-dasharray:190 275;stroke-dashoffset:-60}100%{stroke-dasharray:24 441;stroke-dashoffset:-441}}
.breathe{animation:breathe 2.2s ease-in-out infinite}
@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}
.rot{animation:spin 26s linear infinite;transform-origin:50% 50%}
.rotR{animation:spin 38s linear infinite reverse;transform-origin:50% 50%}
.card{position:relative;display:flex;align-items:center;gap:10px;padding:10px 14px 10px 10px;border-radius:18px;white-space:nowrap}
.bob{animation:bob 5s ease-in-out infinite}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.cardIn{animation:cardIn .8s cubic-bezier(.34,1.56,.64,1) both}
@keyframes cardIn{from{opacity:0;transform:scale(.6) translateY(16px)}to{opacity:1;transform:none}}
.seg{flex:1;height:4px;border-radius:999px;overflow:hidden}
.seg i{display:block;height:100%;border-radius:999px;transition:width .5s cubic-bezier(.2,.8,.2,1)}
.lang{width:100%;display:flex;align-items:center;gap:14px;padding:0 16px;height:62px;border-radius:18px;font:inherit;text-align:left;cursor:pointer;transition:background .25s,border-color .25s,transform .45s cubic-bezier(.34,1.56,.64,1)}
.lang:active{transform:scale(.97);transition-duration:.08s}
.greet{animation:greet .55s cubic-bezier(.34,1.56,.64,1) both}
@keyframes greet{from{opacity:0;transform:translateY(10px) scale(.92)}to{opacity:1;transform:none}}
.radioOn{animation:radioOn .45s cubic-bezier(.34,1.56,.64,1) both}
@keyframes radioOn{from{transform:scale(.4)}to{transform:scale(1)}}
.pd{width:16px;height:16px;border-radius:999px;box-sizing:border-box;transition:background .3s,border-color .3s}
.pop{animation:pop .4s cubic-bezier(.34,1.56,.64,1) both}
@keyframes pop{0%{transform:scale(.3)}100%{transform:scale(1)}}
.wave{animation:wave .5s cubic-bezier(.34,1.56,.64,1) both}
@keyframes wave{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}
.key{height:62px;border-radius:999px;border:0;font:inherit;font-size:26px;font-weight:600;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .45s cubic-bezier(.34,1.56,.64,1),background .2s;-webkit-tap-highlight-color:transparent}
.key:active{transform:scale(.9);transition-duration:.06s}
.scan{position:absolute;left:18px;right:18px;height:3px;border-radius:999px;background:linear-gradient(90deg,transparent,#2F6BFF,transparent);box-shadow:0 0 14px #2F6BFF;animation:scan 1.8s ease-in-out infinite}
@keyframes scan{0%,100%{top:24px}50%{top:104px}}
.ripple{position:absolute;inset:0;border-radius:999px;border:1.5px solid var(--c);animation:rip 2.4s ease-out infinite}
.ripple.r2{animation-delay:1.2s}
@keyframes rip{from{transform:scale(1);opacity:.7}to{transform:scale(1.7);opacity:0}}
.phoneIn{animation:phoneIn 1s cubic-bezier(.2,.9,.25,1) both}@keyframes phoneIn{from{opacity:0;transform:translateY(80px) rotate(0deg)}to{opacity:1;transform:rotate(-5deg)}}.floaty{animation:floaty 6s ease-in-out infinite}@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.notif{animation:notifIn .8s 1.1s cubic-bezier(.34,1.4,.64,1) both}@keyframes notifIn{from{opacity:0;transform:translateY(-46px) scale(.94)}to{opacity:1;transform:none}}.nglass{background:rgba(38,38,44,.72);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);border:1px solid rgba(255,255,255,.12);box-shadow:0 18px 40px rgba(0,0,0,.45)}.nglass-l{background:rgba(255,255,255,.82);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);border:1px solid rgba(255,255,255,.95);box-shadow:0 18px 40px rgba(20,24,40,.18)}
@media (prefers-reduced-motion:reduce){.notif{animation:none}.phoneIn{animation:none;transform:rotate(-5deg)}.floaty{animation:none}.pgF,.pgB,.fadeUp,.orbit,.arc,.breathe,.rot,.rotR,.bob,.cardIn,.greet,.radioOn,.pop,.wave,.scan,.ripple{animation:none}}`;

class FirstOpen extends Board {
  componentDidMount() {
    this.sp = setTimeout(() => this.setState({ step: 'welcome' }), 1900);
  }
  componentWillUnmount() {
    clearTimeout(this.sp);
    clearTimeout(this.p1);
    clearTimeout(this.b1);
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
          line2: '#C9CDD6',
          track: '#E3E6EC',
          action: '#1F5BD8',
          blue: '#1F5BD8',
          green: '#12803F',
          greenTint: 'rgba(18,128,63,.12)',
          blueTint: 'rgba(31,91,216,.1)',
          tile: '#EEF0F4',
          keyBg: '#FFFFFF',
          ring: 'rgba(11,11,15,.12)',
          coinGlow: 'rgba(47,107,255,.25)',
          btnLine: 'rgba(11,11,15,.16)',
          glassCls: 'glass-l',
          heroBg:
            'radial-gradient(80% 70% at 85% 10%, rgba(47,107,255,.20) 0%, rgba(47,107,255,0) 60%), radial-gradient(70% 60% at 0% 100%, rgba(255,122,47,.18) 0%, rgba(255,122,47,0) 60%), #E9ECF3',
          selBg: 'rgba(31,91,216,.06)',
          glow: 'radial-gradient(60% 55% at 50% 52%, rgba(47,107,255,.14) 0%, rgba(47,107,255,0) 70%), radial-gradient(40% 35% at 85% 20%, rgba(255,122,47,.10) 0%, rgba(255,122,47,0) 70%)',
          glowC: 'radial-gradient(70% 45% at 50% 50%, rgba(47,107,255,.10) 0%, rgba(47,107,255,0) 70%)',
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
          track: '#1C1C20',
          action: '#2F6BFF',
          blue: '#7FA6FF',
          green: '#5FDB8E',
          greenTint: 'rgba(95,219,142,.16)',
          blueTint: 'rgba(127,166,255,.16)',
          tile: '#26262C',
          keyBg: '#16161A',
          ring: 'rgba(255,255,255,.12)',
          coinGlow: 'rgba(47,107,255,.45)',
          btnLine: 'rgba(255,255,255,.18)',
          glassCls: 'glass',
          heroBg:
            'radial-gradient(80% 70% at 85% 10%, rgba(47,107,255,.35) 0%, rgba(47,107,255,0) 60%), radial-gradient(70% 60% at 0% 100%, rgba(255,122,47,.22) 0%, rgba(255,122,47,0) 60%), #0E0E12',
          selBg: 'rgba(47,107,255,.12)',
          glow: 'radial-gradient(60% 55% at 50% 52%, rgba(47,107,255,.30) 0%, rgba(47,107,255,0) 70%), radial-gradient(40% 35% at 85% 20%, rgba(255,122,47,.16) 0%, rgba(255,122,47,0) 70%)',
          glowC: 'radial-gradient(70% 45% at 50% 50%, rgba(47,107,255,.22) 0%, rgba(47,107,255,0) 70%)',
        };
    const PHOTO = '';
    const step = st.step || 'splash';
    const order = ['language', 'pin', 'bio', 'next'];
    const go = (s, dir) => this.setState({ step: s, dir: dir || 'f' });
    const lang = st.lang || 'EN';
    const pin = st.pin || '';
    const pinDone = pin.length === 6;
    const L = [
      ['EN', 'English', 'English', 'Welcome!'],
      ['SW', 'Kiswahili', 'Kiswahili', 'Karibu!'],
      ['SO', 'Af-Soomaali', 'Somali', 'Soo dhawoow!'],
      ['AR', 'العربية', 'Arabic', 'أهلاً بك!'],
      ['FR', 'Français', 'French', 'Bienvenue !'],
    ];
    const cur = L.find(x => x[0] === lang);
    const gn = st.gn || 0;
    const stepNo = step === 'language' ? 1 : step === 'pin' ? 2 : step === 'bio' ? 3 : 4;
    const press = d => {
      if (pinDone) return;
      const next = d === 'del' ? pin.slice(0, -1) : pin + d;
      this.setState({ pin: next });
      if (next.length === 6) this.p1 = setTimeout(() => go('bio'), 900);
    };
    const bioOk = !!st.bioOk;
    return {
      t,
      glassCls: t.glassCls,
      notifCls: light ? 'nglass-l' : 'nglass',
      photo: PHOTO,
      hasPhoto: !!PHOTO,
      noPhoto: !PHOTO,
      photoAlt: 'A JamiiPay customer using the app on their phone',
      is: {
        splash: step === 'splash',
        welcome: step === 'welcome',
        flow: order.includes(step),
        language: step === 'language',
        pin: step === 'pin',
        bio: step === 'bio',
        next: step === 'next',
      },
      pg: st.dir === 'b' ? 'pgB' : 'pgF',
      create: () => go('language'),
      back: () => {
        const i = order.indexOf(step);
        if (i <= 0) go('welcome', 'b');
        else {
          clearTimeout(this.p1);
          this.setState({ step: order[i - 1], dir: 'b', pin: '', bioOk: false });
        }
      },
      stepNo,
      segs: [1, 2, 3, 4, 5].map(n => ({ w: n <= stepNo ? '100%' : '0%', c: n < stepNo ? t.ink3 : t.action })),
      greet: cur[3],
      greetA: gn % 2 === 0,
      greetB: gn % 2 === 1,
      langs: L.map(x => ({
        native: x[1],
        en: x[2],
        on: String(x[0] === lang),
        isOn: x[0] === lang,
        bg: x[0] === lang ? t.selBg : t.surf,
        line: x[0] === lang ? t.action : 'transparent',
        ring: x[0] === lang ? t.action : t.line2,
        go: () => {
          if (x[0] !== lang) this.setState({ lang: x[0], gn: gn + 1 });
        },
      })),
      toPin: () => go('pin'),
      pinAria: pin.length + ' of 6 entered',
      dots: [0, 1, 2, 3, 4, 5].map(i => ({
        on: i < pin.length,
        off: i >= pin.length,
        c: pinDone ? '#36C26A' : t.ink,
        anim: pinDone ? 'wave' : 'pop',
        delay: pinDone ? i * 60 + 'ms' : '0ms',
      })),
      keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map(k => ({
        label: k,
        isNum: k !== '' && k !== 'del',
        isDel: k === 'del',
        isBlank: k === '',
        go: () => press(k),
      })),
      scanning: !bioOk,
      bioOk,
      bioColor: bioOk ? (light ? '#12803F' : '#5FDB8E') : t.ink,
      bioRing: bioOk ? 'rgba(54,194,106,.6)' : t.line2,
      bioLabel: bioOk ? 'Fingerprint on' : 'Enable fingerprint',
      enableBio: () => {
        if (bioOk) return;
        this.setState({ bioOk: true });
        this.b1 = setTimeout(() => go('next'), 1100);
      },
      toNext: () => go('next'),
      restart: () => {
        this.setState({ step: 'splash', pin: '', bioOk: false, lang: 'EN', gn: 0, dir: 'f' });
        clearTimeout(this.sp);
        this.sp = setTimeout(() => this.setState({ step: 'welcome' }), 1900);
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
          {v.is.splash && (
            <>
              <div
                role="status"
                aria-label="Opening JamiiPay"
                style={{
                  flex: '1',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '26px',
                  background: v.t.glowC,
                }}
              >
                <div style={{ position: 'relative', width: '168px', height: '168px' }}>
                  {' '}
                  <svg
                    className="orbit"
                    width="168"
                    height="168"
                    viewBox="0 0 168 168"
                    aria-hidden="true"
                    style={{ position: 'absolute', inset: '0' }}
                  >
                    <defs>
                      <linearGradient id="og" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#39B94A"></stop>
                        <stop offset=".5" stopColor="#2F6BFF"></stop>
                        <stop offset="1" stopColor="#FF5F3A"></stop>
                      </linearGradient>
                    </defs>
                    <circle cx="84" cy="84" r="74" fill="none" stroke={v.t.track} strokeWidth="4"></circle>
                    <circle
                      className="arc"
                      cx="84"
                      cy="84"
                      r="74"
                      fill="none"
                      stroke="url(#og)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    ></circle>
                  </svg>{' '}
                  <img
                    className="breathe"
                    src="/logo-128.png"
                    alt="JamiiPay"
                    style={{
                      position: 'absolute',
                      left: '40px',
                      top: '40px',
                      width: '88px',
                      height: '88px',
                      borderRadius: '24px',
                      boxShadow: '0 10px 30px rgba(0,0,0,.25)',
                    }}
                  />{' '}
                </div>
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                    fontWeight: '800',
                    fontSize: '28px',
                    letterSpacing: '-.6px',
                  }}
                >
                  {'JamiiPay'}
                </span>
              </div>
            </>
          )}
          {v.is.welcome && (
            <>
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', padding: '0 22px 22px' }}>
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
                    position: 'relative',
                    flex: 'none',
                    height: '384px',
                    margin: '0 -22px',
                    borderRadius: '0 0 36px 36px',
                    overflow: 'hidden',
                    background: v.t.heroBg,
                  }}
                >
                  {' '}
                  {v.hasPhoto && (
                    <>
                      {' '}
                      <img
                        src={v.photo}
                        alt={v.photoAlt}
                        style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
                      />{' '}
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: '0',
                          background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,.35) 100%)',
                        }}
                      ></div>{' '}
                    </>
                  )}{' '}
                  {v.noPhoto && (
                    <>
                      {' '}
                      <div
                        className="phoneIn"
                        aria-hidden="true"
                        style={{ position: 'absolute', left: '96px', top: '46px', width: '206px', height: '420px' }}
                      >
                        {' '}
                        <div
                          className="floaty"
                          style={{
                            width: '100%',
                            height: '100%',
                            boxSizing: 'border-box',
                            borderRadius: '40px',
                            padding: '7px',
                            background: 'linear-gradient(145deg, #3A3A40, #0B0B0F 40%, #26262C)',
                            boxShadow: '0 30px 70px rgba(0,0,0,.45), inset 0 0 0 1px rgba(255,255,255,.12)',
                          }}
                        >
                          {' '}
                          <div
                            style={{
                              position: 'relative',
                              width: '100%',
                              height: '100%',
                              borderRadius: '33px',
                              overflow: 'hidden',
                              background: '#000000',
                              color: '#F5F5F7',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '12px',
                              padding: '10px 12px',
                              boxSizing: 'border-box',
                              backgroundImage:
                                'radial-gradient(120% 60% at 100% 0%, rgba(47,107,255,.35) 0%, rgba(47,107,255,0) 60%), radial-gradient(80% 40% at 0% 0%, rgba(255,122,47,.22) 0%, rgba(255,122,47,0) 60%)',
                            }}
                          >
                            <span
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                fontSize: '9px',
                                fontWeight: '700',
                              }}
                            >
                              <span>{'9:41'}</span>
                              <span
                                style={{
                                  width: '56px',
                                  height: '16px',
                                  borderRadius: '999px',
                                  background: '#0B0B0F',
                                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.06)',
                                }}
                              ></span>
                              <span>{'5G'}</span>
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                              <span
                                style={{
                                  width: '26px',
                                  height: '26px',
                                  borderRadius: '999px',
                                  padding: '1.5px',
                                  boxSizing: 'border-box',
                                  background:
                                    'conic-gradient(from 210deg, #39B94A, #2F6BFF, #FF5F3A, #FFC23F, #39B94A)',
                                }}
                              >
                                <span
                                  style={{
                                    width: '100%',
                                    height: '100%',
                                    boxSizing: 'border-box',
                                    borderRadius: '999px',
                                    border: '1.5px solid #000',
                                    background: '#1C1C20',
                                    fontSize: '10px',
                                    fontWeight: '800',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  {'A'}
                                </span>
                              </span>
                              <span style={{ display: 'flex', flexDirection: 'column' }}>
                                <span style={{ fontSize: '8px', color: '#A9A9B4' }}>{'Habari za asubuhi'}</span>
                                <b style={{ fontFamily: "'Plus Jakarta Sans Variable', sans-serif", fontSize: '13px' }}>
                                  {'Amina'}
                                </b>
                              </span>
                            </span>
                            <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                              <span style={{ fontSize: '8px', color: '#A9A9B4' }}>{'Total balance'}</span>
                              <b
                                style={{
                                  fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                                  fontSize: '30px',
                                  letterSpacing: '-1px',
                                  lineHeight: '1',
                                }}
                              >
                                {'$248'}
                                <span style={{ fontSize: '18px', color: '#A9A9B4' }}>{'.50'}</span>
                              </b>
                              <span style={{ fontSize: '8px', color: '#8B8B96' }}>{'≈ KSh 32,060'}</span>
                            </span>
                            <span style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
                              <span
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}
                              >
                                <span
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '999px',
                                    background: '#36C26A26',
                                    color: '#36C26A',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path d="M12 5v14M6 13l6 6 6-6"></path>
                                  </svg>
                                </span>
                                <span style={{ fontSize: '8px', fontWeight: '600', color: '#A9A9B4' }}>
                                  {'Receive'}
                                </span>
                              </span>
                              <span
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}
                              >
                                <span
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '999px',
                                    background: '#2F6BFF26',
                                    color: '#2F6BFF',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path d="M12 19V5M6 11l6-6 6 6"></path>
                                  </svg>
                                </span>
                                <span style={{ fontSize: '8px', fontWeight: '600', color: '#A9A9B4' }}>{'Send'}</span>
                              </span>
                              <span
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}
                              >
                                <span
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '999px',
                                    background: '#FF7A2F26',
                                    color: '#FF7A2F',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"></path>
                                  </svg>
                                </span>
                                <span style={{ fontSize: '8px', fontWeight: '600', color: '#A9A9B4' }}>{'Scan'}</span>
                              </span>
                              <span
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}
                              >
                                <span
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '999px',
                                    background: '#7048E826',
                                    color: '#7048E8',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"></path>
                                  </svg>
                                </span>
                                <span style={{ fontSize: '8px', fontWeight: '600', color: '#A9A9B4' }}>{'Save'}</span>
                              </span>
                            </span>
                            <span
                              style={{
                                height: '54px',
                                borderRadius: '14px',
                                padding: '8px 10px',
                                boxSizing: 'border-box',
                                background: 'linear-gradient(120deg, #1F5BD8, #5B3FC4)',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                gap: '2px',
                              }}
                            >
                              <b style={{ fontSize: '10px' }}>{'Save together'}</b>
                              <span style={{ fontSize: '8px', opacity: '.85' }}>{'Start a chama with friends →'}</span>
                            </span>
                            <span style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span
                                  style={{
                                    width: '26px',
                                    height: '26px',
                                    borderRadius: '999px',
                                    background: '#1C1C20',
                                    color: '#F5F5F7',
                                    fontSize: '10px',
                                    fontWeight: '700',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  {'A'}
                                </span>
                                <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                                  <b style={{ fontSize: '10px' }}>{'Wanjiku M.'}</b>
                                  <span style={{ fontSize: '8px', color: '#8B8B96' }}>{'Today'}</span>
                                </span>
                                <b style={{ fontSize: '10px', color: '#5FDB8E' }}>{'+$25.00'}</b>
                              </span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span
                                  style={{
                                    width: '26px',
                                    height: '26px',
                                    borderRadius: '999px',
                                    background: '#1C1C20',
                                    color: '#F5F5F7',
                                    fontSize: '10px',
                                    fontWeight: '700',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  {'K'}
                                </span>
                                <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                                  <b style={{ fontSize: '10px' }}>{'KPLC token'}</b>
                                  <span style={{ fontSize: '8px', color: '#8B8B96' }}>{'Yesterday'}</span>
                                </span>
                                <b style={{ fontSize: '10px', color: '#F5F5F7' }}>{'−$12.40'}</b>
                              </span>
                            </span>
                          </div>{' '}
                        </div>{' '}
                      </div>{' '}
                      <div
                        className="cardIn"
                        style={{ position: 'absolute', right: '14px', top: '296px', animationDelay: '1.6s' }}
                      >
                        <div className={`card bob ${v.glassCls}`}>
                          <span
                            style={{
                              width: '34px',
                              height: '34px',
                              borderRadius: '999px',
                              background: v.t.greenTint,
                              color: v.t.green,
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
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                            </svg>
                          </span>
                          <span style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                            <b style={{ fontSize: '14px' }}>{'Sent to Yusuf'}</b>
                            <span style={{ fontSize: '12px', color: v.t.ink2 }}>{'$40.00 · in 3 seconds'}</span>
                          </span>
                        </div>
                      </div>{' '}
                      <div className="notif" style={{ position: 'absolute', left: '26px', right: '26px', top: '62px' }}>
                        <div
                          className={v.notifCls}
                          style={{
                            borderRadius: '22px',
                            padding: '12px 14px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '11px',
                          }}
                        >
                          <img
                            src="/logo-128.png"
                            alt=""
                            style={{ flex: 'none', width: '38px', height: '38px', borderRadius: '10px' }}
                          />
                          <span
                            style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}
                          >
                            <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                              <b style={{ fontWeight: '700' }}>{'JamiiPay'}</b>
                              <span style={{ color: v.t.ink3 }}>{'now'}</span>
                            </span>
                            <span style={{ fontSize: '13.5px', lineHeight: '1.35', fontWeight: '600' }}>
                              {'Wanjiku sent you $25.00'}
                            </span>
                            <span style={{ fontSize: '12.5px', color: v.t.ink2 }}>{"It's in your wallet now."}</span>
                          </span>
                        </div>
                      </div>{' '}
                    </>
                  )}{' '}
                </div>
                <div
                  style={{
                    flex: '1',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    gap: '12px',
                  }}
                >
                  <h1
                    className="fadeUp"
                    style={{
                      margin: '0',
                      fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                      fontWeight: '800',
                      fontSize: '44px',
                      lineHeight: '1.02',
                      letterSpacing: '-1.4px',
                      animationDelay: '.1s',
                    }}
                  >
                    {'Pay simple.'}
                    <br />
                    <span
                      style={{
                        background: 'linear-gradient(90deg, #39B94A, #2F6BFF 55%, #FF5F3A)',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                      }}
                    >
                      {'Live easy.'}
                    </span>
                  </h1>
                  <p
                    className="fadeUp"
                    style={{ margin: '0', fontSize: '15px', lineHeight: '1.5', color: v.t.ink2, animationDelay: '.2s' }}
                  >
                    {'Hold your money in US dollars. Send and receive anywhere. Only you hold the keys.'}
                  </p>
                  <div
                    className="fadeUp"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      marginTop: '12px',
                      animationDelay: '.3s',
                    }}
                  >
                    <button
                      className="press"
                      onClick={v.create}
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
                      {'Create my wallet'}
                    </button>
                    <button
                      className="press"
                      style={{
                        height: '56px',
                        borderRadius: '999px',
                        border: `1.5px solid ${v.t.btnLine}`,
                        background: 'transparent',
                        color: v.t.ink,
                        font: 'inherit',
                        fontSize: '16px',
                        fontWeight: '700',
                      }}
                    >
                      {'I already have one'}
                    </button>
                  </div>
                  <span
                    className="fadeUp"
                    style={{ alignSelf: 'center', fontSize: '13px', color: v.t.ink3, animationDelay: '.4s' }}
                  >
                    {'Takes about two minutes · No ID needed'}
                  </span>
                </div>
              </div>
            </>
          )}
          {v.is.flow && (
            <>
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
                style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '12px', padding: '6px 16px 0 10px' }}
              >
                <button
                  className="press"
                  onClick={v.back}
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
                  aria-label="Setup progress"
                  aria-valuemin="1"
                  aria-valuemax="5"
                  aria-valuenow={v.stepNo}
                  style={{ flex: '1', display: 'flex', gap: '6px' }}
                >
                  {v.segs.map((g, i) => (
                    <Fragment key={i}>
                      <span className="seg" style={{ background: v.t.track }}>
                        <i style={{ width: g.w, background: g.c }}></i>
                      </span>
                    </Fragment>
                  ))}
                </div>
                <span style={{ flex: 'none', fontSize: '13px', fontWeight: '600', color: v.t.ink3 }}>
                  {v.stepNo}
                  {' of 5'}
                </span>
              </div>
              {v.is.language && (
                <>
                  <div
                    className={v.pg}
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '18px 22px 22px',
                      gap: '18px',
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <h1
                        style={{
                          margin: '0',
                          fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                          fontWeight: '800',
                          fontSize: '32px',
                          letterSpacing: '-.8px',
                        }}
                      >
                        {'Your language'}
                      </h1>
                      <span style={{ fontSize: '14px', color: v.t.ink2 }}>
                        {'You can change this any time from Settings → Language.'}
                      </span>
                    </div>
                    <div aria-hidden="true" style={{ height: '64px', display: 'flex', alignItems: 'center' }}>
                      {v.greetA && (
                        <>
                          <span
                            className="greet"
                            style={{
                              fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                              fontWeight: '800',
                              fontSize: '44px',
                              letterSpacing: '-1px',
                              background: 'linear-gradient(90deg, #39B94A, #2F6BFF 60%, #FF5F3A)',
                              WebkitBackgroundClip: 'text',
                              backgroundClip: 'text',
                              color: 'transparent',
                            }}
                          >
                            {v.greet}
                          </span>
                        </>
                      )}
                      {v.greetB && (
                        <>
                          <span
                            className="greet"
                            style={{
                              fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                              fontWeight: '800',
                              fontSize: '44px',
                              letterSpacing: '-1px',
                              background: 'linear-gradient(90deg, #39B94A, #2F6BFF 60%, #FF5F3A)',
                              WebkitBackgroundClip: 'text',
                              backgroundClip: 'text',
                              color: 'transparent',
                            }}
                          >
                            {v.greet}
                          </span>
                        </>
                      )}
                    </div>
                    <div
                      role="radiogroup"
                      aria-label="Language"
                      style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                    >
                      {v.langs.map((l, i) => (
                        <Fragment key={i}>
                          <button
                            className="lang"
                            role="radio"
                            aria-checked={l.on}
                            onClick={l.go}
                            style={{ background: l.bg, border: `1.5px solid ${l.line}`, color: v.t.ink }}
                          >
                            {' '}
                            <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '1px' }}>
                              <span style={{ fontSize: '16px', fontWeight: '700' }}>{l.native}</span>
                              <span style={{ fontSize: '12.5px', color: v.t.ink3 }}>{l.en}</span>
                            </span>{' '}
                            <span
                              style={{
                                flex: 'none',
                                width: '24px',
                                height: '24px',
                                borderRadius: '999px',
                                boxSizing: 'border-box',
                                border: `2px solid ${l.ring}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              {l.isOn && (
                                <>
                                  <span
                                    className="radioOn"
                                    style={{
                                      width: '12px',
                                      height: '12px',
                                      borderRadius: '999px',
                                      background: v.t.action,
                                    }}
                                  ></span>
                                </>
                              )}
                            </span>{' '}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <button
                      className="press"
                      onClick={v.toPin}
                      style={{
                        marginTop: 'auto',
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
                      {'Continue'}
                    </button>
                  </div>
                </>
              )}
              {v.is.pin && (
                <>
                  <div
                    className={v.pg}
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '18px 22px 20px',
                      gap: '14px',
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <h1
                        style={{
                          margin: '0',
                          fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                          fontWeight: '800',
                          fontSize: '32px',
                          letterSpacing: '-.8px',
                        }}
                      >
                        {'Create a PIN'}
                      </h1>
                      <span style={{ fontSize: '14px', color: v.t.ink2 }}>
                        {"Six characters. You'll use this to approve payments."}
                      </span>
                    </div>
                    <div
                      role="img"
                      aria-label={v.pinAria}
                      style={{
                        height: '70px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '16px',
                      }}
                    >
                      {v.dots.map((d, i) => (
                        <Fragment key={i}>
                          {d.on && (
                            <>
                              <span
                                className={`pd ${d.anim}`}
                                style={{ background: d.c, animationDelay: d.delay }}
                              ></span>
                            </>
                          )}
                          {d.off && (
                            <>
                              <span className="pd" style={{ border: `2px solid ${v.t.line2}` }}></span>
                            </>
                          )}
                        </Fragment>
                      ))}
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '10px 18px',
                        padding: '0 10px',
                      }}
                    >
                      {v.keys.map((k, i) => (
                        <Fragment key={i}>
                          {k.isNum && (
                            <>
                              <button className="key" onClick={k.go} style={{ background: v.t.keyBg, color: v.t.ink }}>
                                {k.label}
                              </button>
                            </>
                          )}
                          {k.isDel && (
                            <>
                              <button
                                className="key"
                                onClick={k.go}
                                aria-label="Delete"
                                style={{ background: 'transparent', color: v.t.ink }}
                              >
                                <svg
                                  width="26"
                                  height="26"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1zM17 9l-6 6M11 9l6 6"></path>
                                </svg>
                              </button>
                            </>
                          )}
                          {k.isBlank && (
                            <>
                              <span></span>
                            </>
                          )}
                        </Fragment>
                      ))}
                    </div>
                    <p
                      style={{
                        margin: 'auto 0 0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        fontSize: '13px',
                        color: v.t.ink3,
                      }}
                    >
                      <svg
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
                        <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"></path>
                      </svg>
                      {'Your PIN never leaves this phone.'}
                    </p>
                  </div>
                </>
              )}
              {v.is.bio && (
                <>
                  <div
                    className={v.pg}
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '18px 22px 22px',
                      gap: '14px',
                    }}
                  >
                    <div
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '30px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ position: 'relative', width: '128px', height: '128px', '--c': v.bioRing }}>
                        {' '}
                        <span className="ripple" aria-hidden="true"></span>
                        <span className="ripple r2" aria-hidden="true"></span>{' '}
                        <span
                          style={{
                            position: 'absolute',
                            inset: '0',
                            overflow: 'hidden',
                            borderRadius: '999px',
                            background: v.t.surf,
                            border: `1px solid ${v.t.line}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: v.bioColor,
                            transition: 'color .3s',
                          }}
                        >
                          <svg
                            width="62"
                            height="62"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M4.6 7.4A9 9 0 0 1 20 9.5M3.5 13.5a9.5 9.5 0 0 1 .2-3.6M7.1 19.3A12 12 0 0 1 6 13.5a6 6 0 0 1 12 0v.5M12 13.5v1a12 12 0 0 1-1.8 6.3M9 13.5a3 3 0 0 1 6 0v1a15 15 0 0 1-.9 5M17.7 17.5a20 20 0 0 0 .3-2.5M20.4 13a8 8 0 0 1 .1 1.2"></path>
                          </svg>
                          {v.scanning && (
                            <>
                              <span className="scan" aria-hidden="true"></span>
                            </>
                          )}
                        </span>{' '}
                        {v.bioOk && (
                          <>
                            <span
                              className="pop"
                              style={{
                                position: 'absolute',
                                right: '0',
                                bottom: '4px',
                                width: '38px',
                                height: '38px',
                                borderRadius: '999px',
                                background: '#36C26A',
                                border: `4px solid ${v.t.bg}`,
                                boxSizing: 'border-box',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#062012"
                                strokeWidth="3.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                              </svg>
                            </span>
                          </>
                        )}{' '}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <h1
                          style={{
                            margin: '0',
                            fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                            fontWeight: '800',
                            fontSize: '32px',
                            letterSpacing: '-.8px',
                          }}
                        >
                          {'Faster unlocking'}
                        </h1>
                        <span style={{ fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}>
                          {
                            'Use your fingerprint instead of typing your PIN each time. Your PIN still works as a backup.'
                          }
                        </span>
                      </div>
                    </div>
                    <button
                      className="press"
                      onClick={v.enableBio}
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
                      {v.bioLabel}
                    </button>
                    <button
                      className="press"
                      onClick={v.toNext}
                      style={{
                        height: '52px',
                        borderRadius: '999px',
                        border: '0',
                        background: 'transparent',
                        color: v.t.ink2,
                        font: 'inherit',
                        fontSize: '15px',
                        fontWeight: '700',
                      }}
                    >
                      {'Not now'}
                    </button>
                  </div>
                </>
              )}
              {v.is.next && (
                <>
                  <div
                    className={v.pg}
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '18px 22px 22px',
                      gap: '16px',
                    }}
                  >
                    <div
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        gap: '14px',
                      }}
                    >
                      <span style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '.6px', color: v.t.ink3 }}>
                        {'NEXT UP'}
                      </span>
                      <h1
                        style={{
                          margin: '0',
                          fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
                          fontWeight: '800',
                          fontSize: '32px',
                          letterSpacing: '-.8px',
                          lineHeight: '1.1',
                        }}
                      >
                        {'Pick your payment name'}
                      </h1>
                      <span style={{ fontSize: '15px', lineHeight: '1.5', color: v.t.ink2 }}>
                        {'This part of the flow is on the '}
                        <b style={{ color: v.t.ink }}>{'Payment name'}</b>
                        {' board, then Guardians and '}
                        <b style={{ color: v.t.ink }}>{"You're all set"}</b>
                        {'.'}
                      </span>
                    </div>
                    <button
                      className="press"
                      onClick={v.restart}
                      style={{
                        height: '56px',
                        borderRadius: '999px',
                        border: `1.5px solid ${v.t.btnLine}`,
                        background: 'transparent',
                        color: v.t.ink,
                        font: 'inherit',
                        fontSize: '16px',
                        fontWeight: '700',
                      }}
                    >
                      {'Play from the start'}
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </>
    );
  }
}

export default FirstOpen;
