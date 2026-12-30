// @ts-nocheck
// Generated from the Members board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.num{font-variant-numeric:tabular-nums}
.mono{font-family:'JetBrains Mono',monospace;font-weight:700}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1),background-color .25s,color .25s,opacity .25s;cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.95);transition-duration:.07s}
.press[aria-disabled="true"]{cursor:not-allowed}
.lbl{margin:0 4px;font-size:13px;font-weight:700}
.av{flex:none;border-radius:999px;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}
.row{display:flex;align-items:center;gap:12px;padding:11px 14px}
.tag{flex:none;height:22px;padding:0 8px;border-radius:999px;display:inline-flex;align-items:center;font-size:11px;font-weight:800;letter-spacing:.2px}
.mini{flex:none;height:32px;padding:0 13px;border-radius:999px;border:0;font:inherit;font-size:13px;font-weight:700;display:flex;align-items:center;gap:5px}
.rowIn{animation:rowIn .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes rowIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.swap{animation:swap .4s cubic-bezier(.34,1.56,.64,1) both}
@keyframes swap{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
.lockIn{animation:lockIn .5s cubic-bezier(.34,1.3,.64,1) both}
@keyframes lockIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.dim{animation:fade .2s ease both}
@keyframes fade{from{opacity:0}to{opacity:1}}
.alert{animation:alertIn .35s cubic-bezier(.34,1.4,.64,1) both}
@keyframes alertIn{from{opacity:0;transform:scale(1.12)}to{opacity:1;transform:none}}
.sheet{animation:sheetUp .45s cubic-bezier(.34,1.2,.64,1) both}
@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}
.shake{animation:shake .45s cubic-bezier(.36,.07,.19,.97) both}
.shake2{animation:shake2 .45s cubic-bezier(.36,.07,.19,.97) both}
@keyframes shake{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
@keyframes shake2{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
.hIn{flex:1;min-width:0;border:0;outline:none;background:transparent;font:700 17px 'JetBrains Mono',monospace;letter-spacing:.3px}
.veil{animation:veil .5s cubic-bezier(.34,1.56,.64,1) both}
@keyframes veil{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}
.spin{width:36px;height:36px;box-sizing:border-box;border-radius:999px;border:3.5px solid currentColor;border-right-color:transparent;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.isl{position:absolute;top:8px;left:50%;z-index:60;display:flex;align-items:center;gap:12px;height:56px;padding:0 22px 0 10px;box-sizing:border-box;border-radius:999px;background:#0B0B0F;border:1px solid rgba(255,255,255,.09);box-shadow:0 16px 40px rgba(0,0,0,.4);color:#F5F5F7;white-space:nowrap;transform-origin:50% 0;animation:islIn .7s cubic-bezier(.34,1.56,.64,1) both}
.isl.out{animation:islOut .34s cubic-bezier(.5,0,.9,.4) both}
@keyframes islIn{0%{opacity:0;transform:translateX(-50%) translateY(-22px) scale(.3,.55)}55%{opacity:1}100%{opacity:1;transform:translateX(-50%) scale(1)}}
@keyframes islOut{0%{opacity:1;transform:translateX(-50%) scale(1)}100%{opacity:0;transform:translateX(-50%) translateY(-16px) scale(.45,.7)}}
.isl-ic{flex:none;width:36px;height:36px;border-radius:999px;display:flex;align-items:center;justify-content:center;animation:islPop .6s .12s cubic-bezier(.34,1.56,.64,1) both}
@keyframes islPop{0%{transform:scale(0)}100%{transform:scale(1)}}
.isl-c{display:flex;flex-direction:column;gap:1px;animation:islC .4s .22s ease-out both}
@keyframes islC{0%{opacity:0;transform:translateX(-8px)}100%{opacity:1;transform:none}}
.isl-c b{font-size:14px;font-weight:700}
.isl-s{font-size:12px;font-weight:600;color:#8B8B96}
@media (prefers-reduced-motion:reduce){.rowIn,.swap,.lockIn,.dim,.alert,.sheet,.shake,.shake2,.veil{animation:none}.isl,.isl *{animation-duration:.01s!important;animation-delay:0s!important}.press{transition:none}}`;

class Members extends Board {
  componentWillUnmount() {
    [this.tA, this.tB, this.tC, this.t1].forEach(clearTimeout);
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
          coral: '#D93A35',
          amber: '#9A6200',
          amberBg: 'rgba(176,112,0,.1)',
          blueBg: 'rgba(31,91,216,.1)',
          greenBg: 'rgba(18,128,63,.1)',
          coralBg: 'rgba(217,58,53,.09)',
          sep: 'rgba(11,22,48,.08)',
          scrim: 'rgba(11,11,15,.35)',
          alertBg: '#FFFFFF',
          sheetBg: '#F4F5F7',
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
          coral: '#F0524D',
          amber: '#FFC23F',
          amberBg: 'rgba(255,194,63,.12)',
          blueBg: 'rgba(47,107,255,.16)',
          greenBg: 'rgba(95,219,142,.14)',
          coralBg: 'rgba(240,82,77,.14)',
          sep: 'rgba(255,255,255,.07)',
          scrim: 'rgba(0,0,0,.6)',
          alertBg: '#1C1C20',
          sheetBg: '#121214',
          shadow: 'none',
        };
    const buzz = p => {};
    const islDo = o => {
      clearTimeout(this.tA);
      clearTimeout(this.tB);
      clearTimeout(this.tC);
      this.setState({ ct: null });
      this.tC = setTimeout(() => this.setState({ ct: Object.assign({ out: false }, o) }), 30);
      this.tA = setTimeout(() => this.setState({ ct: Object.assign({ out: true }, o) }), 3000);
      this.tB = setTimeout(() => this.setState({ ct: null }), 3350);
    };
    const MEMBERS = [
      { id: 'wm', i: 'WM', c: '#E0697A', name: 'Wanjiku M.', base: 'wanjiku7', check: 'k', owner: true },
      { id: 'me', i: 'A', c: '#2F6BFF', name: 'Amina', base: 'amina', check: '7', you: true },
      { id: 'am', i: 'AW', c: '#8E6CF0', name: 'Achieng W.', base: 'achieng', check: '4' },
      { id: 'ot', i: 'OT', c: '#2BB3A3', name: 'Otieno', base: 'otieno31', check: 'x' },
      { id: 'bk', i: 'BK', c: '#E39B2D', name: 'Brian K.', base: 'briank', check: '2' },
      { id: 'fa', i: 'FA', c: '#4F8CF7', name: 'Fatuma', base: 'fatuma88', check: 'm' },
    ];
    const ADDABLE = [
      { id: 'yu', i: 'YH', c: '#E0697A', name: 'Yusuf Hassan', base: 'yusuf4', check: '2' },
      { id: 'ke', i: 'KO', c: '#36C26A', name: 'Kevin Odhiambo', base: 'kevo', check: 'p' },
    ];
    const pendingId = st.pendingId || null;
    const locked = !!st.demoVote || !!pendingId;
    const invited = st.invited || [];
    const ICON = {
      ok: 'M5 12.5l4.5 4.5L19 7.5',
      vote: 'M9 12l2 2 4-4M5 7h14l1 13H4z',
      lock: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z',
      send: 'M4 12l16-8-6 16-3-7z',
    };
    const blocked = () => {
      buzz([12, 50, 12]);
      islDo({ kind: 'lock', title: 'A vote is already open', what: 'Wait until it resolves' });
    };
    const target = MEMBERS.find(m => m.id === st.confirmId);
    const handle = (st.handle || '').trim().replace(/^@/, '');
    const sendInvite = () => {
      const h = ((this.state && this.state.handle) || '').trim().replace(/^@/, '');
      if (!h) {
        buzz([12, 50, 12]);
        this.setState({ hErr: true, hShake: ((this.state && this.state.hShake) || 0) + 1 });
        return;
      }
      buzz(10);
      this.setState({ inviteOpen: false, handle: '', hErr: false });
      islDo({ kind: 'send', title: 'Invited ' + h, what: 'They need to accept before the group votes.' });
    };
    const ct = st.ct;
    return {
      t,
      demo: st.demoVote
        ? { on: 'true', label: 'Demo: vote open', bg: t.amberBg, fg: t.amber }
        : { on: 'false', label: 'Demo: no vote', bg: t.surf2, fg: t.ink3 },
      toggleVote: () => {
        buzz(5);
        this.setState({ demoVote: !st.demoVote, pendingId: null });
      },
      countLabel: MEMBERS.length + ' members',
      lock: {
        on: locked,
        off: !locked,
        dis: locked ? 'true' : 'false',
        op: locked ? '.45' : '1',
        title: pendingId
          ? 'Vote open: remove ' + (MEMBERS.find(m => m.id === pendingId) || {}).name
          : 'Vote open: withdraw $120.00',
      },
      members: MEMBERS.map((m, i) => ({
        i: m.i,
        c: m.c,
        name: m.name,
        base: m.base,
        check: m.check,
        you: !!m.you,
        owner: !!m.owner,
        sep: i === 0 ? '0' : '1px solid ' + t.sep,
        pending: pendingId === m.id,
        canRemove: !m.owner && pendingId !== m.id,
        dis: locked ? 'true' : 'false',
        op: locked ? '.4' : '1',
        rmBg: t.coralBg,
        rmFg: t.coral,
        aria: 'Propose removing ' + m.name,
        remove: () => {
          if (locked) return blocked();
          buzz(10);
          this.setState({ confirmId: m.id });
        },
      })),
      confirm: { on: !!target, name: target ? target.name : '', i: target ? target.i : '', c: target ? target.c : '' },
      doRemove: () => {
        const m = target;
        if (!m) return;
        buzz(12);
        this.setState({ confirmId: null, veil: true });
        clearTimeout(this.t1);
        this.t1 = setTimeout(() => {
          buzz([10, 40, 18]);
          this.setState({ veil: false, pendingId: m.id });
          islDo({ kind: 'vote', title: 'Vote opened', what: 'In the app, the vote screen opens next' });
        }, 1100);
      },
      veil: !!st.veil,
      openInvite: () => {
        if (locked) return blocked();
        buzz(8);
        this.setState({ inviteOpen: true, handle: '', hErr: false });
        setTimeout(() => {
          try {
            const el = this.root.getElementById('hdl');
            if (el) {
              el.value = '';
              el.focus();
            }
          } catch (e) {}
        }, 60);
      },
      invite: {
        on: !!st.inviteOpen,
        err: !!st.hErr,
        cls: st.hErr ? (st.hShake % 2 ? 'shake' : 'shake2') : '',
        line: st.hErr ? t.coral : handle ? t.action : 'transparent',
        btnBg: handle ? t.action : t.surf2,
        btnFg: handle ? '#FFFFFF' : t.ink3,
      },
      onHandle: e => {
        const v = e && e.target ? e.target.value : '';
        if (v !== st.handle) this.setState({ handle: v, hErr: false });
      },
      onHandleKey: e => {
        if (e && e.key === 'Enter') {
          if (e.preventDefault) e.preventDefault();
          sendInvite();
        }
      },
      sendInvite,
      closeAll: () => this.setState({ confirmId: null, inviteOpen: false, hErr: false }),
      addable: ADDABLE.map((a, i) => {
        const done = invited.includes(a.id);
        return Object.assign({}, a, {
          sep: i === 0 ? '0' : '1px solid ' + t.sep,
          invited: done,
          canAdd: !done,
          rowOp: locked && !done ? '.45' : '1',
          aria: 'Invite ' + a.name + ' to the group',
          add: () => {
            if (locked) return blocked();
            buzz(10);
            this.setState({ invited: invited.concat(a.id) });
            islDo({
              kind: 'send',
              title: 'Invited ' + a.name.split(' ')[0],
              what: 'They need to accept before the group votes.',
            });
          },
        });
      }),
      toast: {
        on: !!ct,
        cls: ct && ct.out ? 'isl out' : 'isl',
        title: ct ? ct.title : '',
        what: ct ? ct.what : '',
        icBg: !ct ? '' : ct.kind === 'lock' ? '#FF9F0A' : ct.kind === 'vote' ? '#FF9F0A' : '#36C26A',
        icon: ct ? ICON[ct.kind] : '',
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
              padding: '4px 12px 0 8px',
            }}
          >
            <button
              className="press"
              aria-label="Back to Mama Mboga Chama"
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
              {'Mama Mboga Chama'}
            </button>
            <button
              className="press"
              onClick={v.toggleVote}
              aria-pressed={v.demo.on}
              style={{
                height: '28px',
                padding: '0 10px',
                borderRadius: '999px',
                border: '0',
                background: v.demo.bg,
                color: v.demo.fg,
                font: 'inherit',
                fontSize: '11px',
                fontWeight: '700',
                visibility: 'hidden',
              }}
            >
              {v.demo.label}
            </button>
          </div>
          <div
            className="scr"
            style={{
              flex: '1',
              minHeight: '0',
              overflow: 'auto',
              padding: '2px 16px 30px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ margin: '0 4px 4px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <h1
                style={{ margin: '0', fontSize: '30px', fontWeight: '800', letterSpacing: '-.8px', lineHeight: '1.1' }}
              >
                {'Manage members'}
              </h1>
              <span className="num" style={{ fontSize: '14px', color: v.t.ink3 }}>
                {v.countLabel}
              </span>
            </div>
            {v.lock.on && (
              <>
                <div
                  className="lockIn"
                  role="status"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    padding: '14px',
                    borderRadius: '18px',
                    background: v.t.amberBg,
                  }}
                >
                  <span
                    style={{
                      flex: 'none',
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      background: '#FF9F0A',
                      color: '#fff',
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
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M9 12l2 2 4-4M5 7h14l1 13H4zM8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"></path>
                    </svg>
                  </span>
                  <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    <b style={{ fontSize: '14.5px' }}>{v.lock.title}</b>
                    <span style={{ fontSize: '13px', lineHeight: '1.45', color: v.t.ink2 }}>
                      {'A vote is already open for this group — new proposals have to wait until it resolves.'}
                    </span>
                  </span>
                </div>
              </>
            )}
            {v.lock.off && (
              <>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 14px',
                    borderRadius: '18px',
                    background: v.t.surf,
                    boxShadow: v.t.shadow,
                  }}
                >
                  <span
                    style={{
                      flex: 'none',
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      background: v.t.surf2,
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
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"></path>
                    </svg>
                  </span>
                  <span style={{ flex: '1', fontSize: '13px', lineHeight: '1.45', color: v.t.ink2 }}>
                    {
                      'Nobody joins or leaves instantly. New people accept an invite first, and removals go to a group vote.'
                    }
                  </span>
                </div>
              </>
            )}
            <span className="lbl" style={{ marginTop: '8px', color: v.t.ink3 }}>
              {'Current members'}
            </span>
            <div
              className="rowIn"
              style={{ borderRadius: '20px', background: v.t.surf, boxShadow: v.t.shadow, overflow: 'hidden' }}
            >
              {' '}
              {v.members.map((m, i) => (
                <Fragment key={i}>
                  {' '}
                  <div className="row" style={{ borderTop: m.sep }}>
                    {' '}
                    <span className="av" style={{ width: '40px', height: '40px', fontSize: '14px', background: m.c }}>
                      {m.i}
                    </span>{' '}
                    <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <b
                          style={{
                            fontSize: '15px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {m.name}
                        </b>
                        {m.you && (
                          <>
                            <span className="tag" style={{ background: v.t.blueBg, color: v.t.blue }}>
                              {'YOU'}
                            </span>
                          </>
                        )}
                        {m.owner && (
                          <>
                            <span className="tag" style={{ background: v.t.surf2, color: v.t.ink2 }}>
                              {'OWNER'}
                            </span>
                          </>
                        )}
                      </span>
                      <span className="mono" style={{ fontSize: '12px', color: v.t.ink3 }}>
                        {m.base}
                        <span style={{ color: v.t.green }}>{m.check}</span>
                      </span>
                    </span>{' '}
                    {m.pending && (
                      <>
                        <span className="tag swap" style={{ background: v.t.amberBg, color: v.t.amber }}>
                          {'VOTE OPEN'}
                        </span>
                      </>
                    )}{' '}
                    {m.canRemove && (
                      <>
                        <button
                          className="press mini"
                          onClick={m.remove}
                          aria-disabled={m.dis}
                          aria-label={m.aria}
                          style={{ background: m.rmBg, color: m.rmFg, opacity: m.op }}
                        >
                          {'Remove'}
                        </button>
                      </>
                    )}{' '}
                  </div>{' '}
                </Fragment>
              ))}{' '}
            </div>
            <button
              className="press"
              onClick={v.openInvite}
              aria-disabled={v.lock.dis}
              style={{
                marginTop: '8px',
                height: '52px',
                borderRadius: '999px',
                border: `1.5px solid ${v.t.line2}`,
                background: 'transparent',
                color: v.t.ink,
                font: 'inherit',
                fontSize: '15px',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                opacity: v.lock.op,
              }}
            >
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
                <path d="M16 12a4 4 0 1 0-1.2 2.8M16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7.1"></path>
              </svg>
              {'Invite by payment name'}
            </button>
            <span className="lbl" style={{ marginTop: '12px', color: v.t.ink3 }}>
              {'Add from contacts'}
            </span>
            <div style={{ borderRadius: '20px', background: v.t.surf, boxShadow: v.t.shadow, overflow: 'hidden' }}>
              {' '}
              {v.addable.map((a, i) => (
                <Fragment key={i}>
                  {' '}
                  <div className="row" style={{ borderTop: a.sep, opacity: a.rowOp }}>
                    {' '}
                    <span className="av" style={{ width: '40px', height: '40px', fontSize: '14px', background: a.c }}>
                      {a.i}
                    </span>{' '}
                    <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <b style={{ fontSize: '15px' }}>{a.name}</b>
                      <span className="mono" style={{ fontSize: '12px', color: v.t.ink3 }}>
                        {a.base}
                        <span style={{ color: v.t.green }}>{a.check}</span>
                      </span>
                    </span>{' '}
                    {a.invited && (
                      <>
                        <span className="tag swap" style={{ background: v.t.greenBg, color: v.t.green }}>
                          {'INVITED'}
                        </span>
                      </>
                    )}{' '}
                    {a.canAdd && (
                      <>
                        <button
                          className="press mini"
                          onClick={a.add}
                          aria-disabled={v.lock.dis}
                          aria-label={a.aria}
                          style={{ background: v.t.greenBg, color: v.t.green }}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            aria-hidden="true"
                          >
                            <path d="M12 5v14M5 12h14"></path>
                          </svg>
                          {'Invite'}
                        </button>
                      </>
                    )}{' '}
                  </div>{' '}
                </Fragment>
              ))}{' '}
            </div>
            <span style={{ margin: '2px 4px 0', fontSize: '12.5px', lineHeight: '1.45', color: v.t.ink3 }}>
              {"Contacts who haven't joined Jamii yet can't be invited to a group until they do."}
            </span>
          </div>
          {v.confirm.on && (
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
                  className="alert"
                  role="alertdialog"
                  aria-labelledby="cfT"
                  style={{
                    width: '296px',
                    borderRadius: '22px',
                    background: v.t.alertBg,
                    overflow: 'hidden',
                    textAlign: 'center',
                    boxShadow: '0 24px 60px rgba(0,0,0,.35)',
                  }}
                >
                  {' '}
                  <div
                    style={{
                      padding: '22px 18px 18px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <span
                      className="av"
                      style={{ width: '52px', height: '52px', fontSize: '18px', background: v.confirm.c }}
                    >
                      {v.confirm.i}
                    </span>
                    <b id="cfT" style={{ marginTop: '4px', fontSize: '17px', fontWeight: '800' }}>
                      {'Propose removing '}
                      {v.confirm.name}
                      {'?'}
                    </b>
                    <span style={{ fontSize: '13.5px', lineHeight: '1.5', color: v.t.ink2 }}>
                      {'This opens a vote — '}
                      {v.confirm.name}
                      {' only leaves the group once the vote actually passes.'}
                    </span>
                  </div>{' '}
                  <button
                    className="press"
                    onClick={v.doRemove}
                    style={{
                      display: 'block',
                      width: '100%',
                      height: '50px',
                      border: '0',
                      borderTop: `1px solid ${v.t.sep}`,
                      background: 'transparent',
                      color: v.t.coral,
                      font: 'inherit',
                      fontSize: '16px',
                      fontWeight: '800',
                    }}
                  >
                    {'Open vote'}
                  </button>{' '}
                  <button
                    className="press"
                    onClick={v.closeAll}
                    style={{
                      display: 'block',
                      width: '100%',
                      height: '50px',
                      border: '0',
                      borderTop: `1px solid ${v.t.sep}`,
                      background: 'transparent',
                      color: v.t.blue,
                      font: 'inherit',
                      fontSize: '16px',
                      fontWeight: '600',
                    }}
                  >
                    {'Cancel'}
                  </button>{' '}
                </div>
              </div>
            </>
          )}
          {v.invite.on && (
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
                  aria-label="Cancel"
                  onClick={v.closeAll}
                  style={{ flex: '1', border: '0', background: 'transparent', cursor: 'pointer' }}
                ></button>
                <div
                  className="sheet"
                  role="dialog"
                  aria-label="Invite by payment name"
                  style={{
                    background: v.t.sheetBg,
                    borderRadius: '28px 28px 0 0',
                    padding: '10px 18px 26px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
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
                  <b style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '-.3px', padding: '0 4px' }}>
                    {'Invite by payment name'}
                  </b>
                  <span style={{ padding: '0 4px', fontSize: '13.5px', lineHeight: '1.45', color: v.t.ink2 }}>
                    {"Works even if they're not in your contacts. They need to accept before the group votes."}
                  </span>
                  <div
                    className={v.invite.cls}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      height: '58px',
                      padding: '0 14px',
                      borderRadius: '18px',
                      background: v.t.surf,
                      border: `2px solid ${v.invite.line}`,
                    }}
                  >
                    <span style={{ font: "700 17px 'JetBrains Mono', monospace", color: v.t.ink3 }}>{'@'}</span>
                    <input
                      id="hdl"
                      className="hIn"
                      type="text"
                      autoComplete="off"
                      autoCapitalize="none"
                      spellCheck="false"
                      aria-label="Payment name"
                      placeholder="e.g. amina42"
                      onInput={v.onHandle}
                      onKeyDown={v.onHandleKey}
                      style={{ color: v.t.ink }}
                    />
                  </div>
                  {v.invite.err && (
                    <>
                      <span
                        role="alert"
                        style={{
                          padding: '0 4px',
                          marginTop: '-4px',
                          fontSize: '13px',
                          fontWeight: '700',
                          color: v.t.coral,
                        }}
                      >
                        {'Type their payment name first'}
                      </span>
                    </>
                  )}
                  <button
                    className="press"
                    onClick={v.sendInvite}
                    style={{
                      height: '56px',
                      borderRadius: '999px',
                      border: '0',
                      background: v.invite.btnBg,
                      color: v.invite.btnFg,
                      font: 'inherit',
                      fontSize: '16px',
                      fontWeight: '700',
                    }}
                  >
                    {'Invite'}
                  </button>
                  <button
                    onClick={v.closeAll}
                    style={{
                      minHeight: '44px',
                      border: '0',
                      background: 'transparent',
                      color: v.t.ink2,
                      font: 'inherit',
                      fontSize: '15px',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    {'Cancel'}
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
                  zIndex: '45',
                  background: v.t.scrim,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  className="veil"
                  role="status"
                  style={{
                    width: '210px',
                    padding: '26px 18px 22px',
                    boxSizing: 'border-box',
                    borderRadius: '26px',
                    background: v.t.alertBg,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '14px',
                  }}
                >
                  <span className="spin" style={{ color: v.t.action }}></span>
                  <b style={{ fontSize: '15.5px' }}>{'Opening the vote…'}</b>
                </div>
              </div>
            </>
          )}
          {v.toast.on && (
            <>
              <div className={v.toast.cls} role="status" aria-live="polite">
                {' '}
                <span className="isl-ic" style={{ background: v.toast.icBg }}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={v.toast.icon}></path>
                  </svg>
                </span>{' '}
                <span className="isl-c">
                  <b>{v.toast.title}</b>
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

export default Members;
