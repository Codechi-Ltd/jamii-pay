// @ts-nocheck
// Generated from the GroupChat board in the JamiiPay design canvas. Change the board, not this file.
import { Fragment } from 'react';
import { Board } from '../Board';

export const css = `.scr>*{flex-shrink:0}
.num{font-variant-numeric:tabular-nums}
.mono{font-family:'JetBrains Mono',monospace;font-weight:700}
.press{transition:transform .45s cubic-bezier(.34,1.56,.64,1),background-color .25s,color .25s,opacity .25s;cursor:pointer;-webkit-tap-highlight-color:transparent}
.press:active{transform:scale(.94);transition-duration:.07s}
.av{flex:none;border-radius:999px;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;box-sizing:border-box}
.stack{display:flex}
.stack .av{width:28px;height:28px;font-size:10.5px;margin-left:-8px}
.stack .av:first-child{margin-left:0}
.bw{position:relative;display:flex;align-items:flex-end;gap:8px;user-select:none;-webkit-user-select:none;touch-action:pan-y}
.bub{position:relative;max-width:72%;padding:8px 12px 6px;box-sizing:border-box;font-size:15px;line-height:1.38;overflow-wrap:anywhere;cursor:grab}
.bub.anim{transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
.new{animation:newB .45s cubic-bezier(.34,1.4,.64,1) both}
@keyframes newB{from{opacity:0;transform:translateY(12px) scale(.9)}to{opacity:1;transform:none}}
.swipeIc{position:absolute;top:50%;width:28px;height:28px;margin-top:-14px;border-radius:999px;display:flex;align-items:center;justify-content:center}
.dim{animation:fade .2s ease both}
@keyframes fade{from{opacity:0}to{opacity:1}}
.sheet{animation:sheetUp .45s cubic-bezier(.34,1.2,.64,1) both}
@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}
.slideUp{animation:slideUp .3s cubic-bezier(.2,.8,.2,1) both}
@keyframes slideUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.ctxIn{animation:ctxIn .5s cubic-bezier(.34,1.3,.64,1) .2s both}
@keyframes ctxIn{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}
.msgIn{flex:1;min-width:0;border:0;outline:none;background:transparent;font:500 16px 'Plus Jakarta Sans Variable',sans-serif}
.spin{width:18px;height:18px;box-sizing:border-box;border-radius:999px;border:2.4px solid currentColor;border-right-color:transparent;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.pulse{animation:pulse 1.8s ease-in-out infinite}
@keyframes pulse{50%{opacity:.4}}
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
.isl-btn{flex:none;height:34px;margin-left:4px;margin-right:-12px;padding:0 14px;border-radius:999px;border:0;background:rgba(255,255,255,.14);color:#F5F5F7;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
@media (prefers-reduced-motion:reduce){.new,.dim,.sheet,.slideUp,.ctxIn,.pulse{animation:none}.bub.anim{transition:none}.isl,.isl *{animation-duration:.01s!important;animation-delay:0s!important}.press{transition:none}}`;

class GroupChat extends Board {
  componentDidMount() {
    try {
      setTimeout(() => {
        const el = this.root.getElementById('thread');
        if (el) el.scrollTop = el.scrollHeight;
      }, 60);
    } catch (e) {}
  }
  componentWillUnmount() {
    [this.tA, this.tB, this.tC, this.tS, this.tL, this.tScroll].forEach(clearTimeout);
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
          sep: 'rgba(11,22,48,.08)',
          scrim: 'rgba(11,11,15,.35)',
          sheetBg: '#F4F5F7',
          shadow: '0 1px 2px rgba(11,22,48,.06), 0 8px 24px rgba(11,22,48,.05)',
          other: '#FFFFFF',
          qMine: 'rgba(255,255,255,.18)',
          qOther: '#F1F3F6',
        }
      : {
          bg: '#000000',
          surf: '#1C1C20',
          surf2: '#26262B',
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
          sep: 'rgba(255,255,255,.08)',
          scrim: 'rgba(0,0,0,.6)',
          sheetBg: '#121214',
          shadow: 'none',
          other: '#1C1C20',
          qMine: 'rgba(255,255,255,.16)',
          qOther: 'rgba(255,255,255,.06)',
        };
    const buzz = p => {};
    const MAX = 66;
    const PEOPLE = {
      'Wanjiku M.': { i: 'WM', c: '#E0697A', base: 'wanjiku7', check: 'k' },
      'Achieng W.': { i: 'AW', c: '#8E6CF0', base: 'achieng', check: '4' },
      Otieno: { i: 'OT', c: '#2BB3A3', base: 'otieno31', check: 'x' },
      'Brian K.': { i: 'BK', c: '#E39B2D', base: 'briank', check: '2' },
      Fatuma: { i: 'FA', c: '#4F8CF7', base: 'fatuma88', check: 'm' },
    };
    const MSGS0 = [
      {
        id: 'm1',
        day: 'Yesterday',
        who: 'Wanjiku M.',
        body: 'Contributions due Friday, everyone',
        time: '6:12 pm',
        pinned: true,
      },
      { id: 'm2', day: 'Yesterday', who: 'Brian K.', body: 'Mine is in already', time: '6:15 pm' },
      { id: 'm3', day: 'Yesterday', who: 'me', body: 'Noted, sending mine tonight', time: '6:20 pm' },
      { id: 'm4', day: 'Today', who: 'Achieng W.', body: 'Sent $20 to the pool', time: '9:40 am' },
      { id: 'm5', day: 'Today', who: 'Achieng W.', body: 'Check please', time: '9:41 am' },
      { id: 'm6', day: 'Today', who: 'Otieno', body: 'Received, asante!', time: '9:44 am', reply: 'm4' },
      { id: 'm7', day: 'Today', who: 'Wanjiku M.', body: 'Vote for the stock withdrawal is open', time: '9:58 am' },
      { id: 'm8', day: 'Today', who: 'Fatuma', body: 'Voting yes, the shop needs it', time: '10:05 am' },
    ];
    const msgs = st.msgs || MSGS0;
    const setMsgs = fn => this.setState({ msgs: fn((this.state && this.state.msgs) || MSGS0) });
    const islDo = o => {
      clearTimeout(this.tA);
      clearTimeout(this.tB);
      clearTimeout(this.tC);
      this.setState({ ct: null });
      this.tC = setTimeout(() => this.setState({ ct: Object.assign({ out: false }, o) }), 30);
      this.tA = setTimeout(() => this.setState({ ct: Object.assign({ out: true }, o) }), o.retry ? 4200 : 2600);
      this.tB = setTimeout(() => this.setState({ ct: null }), o.retry ? 4550 : 2950);
    };
    const scrollEnd = () => {
      clearTimeout(this.tScroll);
      this.tScroll = setTimeout(() => {
        try {
          const el = this.root.getElementById('thread');
          if (el) el.scrollTop = el.scrollHeight;
        } catch (e) {}
      }, 40);
    };
    const setField = v => {
      try {
        const el = this.root.getElementById('msg');
        if (el) el.value = v;
      } catch (e) {}
    };
    const ICON = {
      copy: 'M9 9h10v10H9zM5 15V5h10',
      err: 'M12 8v5M12 16.5h.01',
      go: 'M5 12h14M13 6l6 6-6 6',
      reply: 'M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5V20',
      pin: 'M15 3l6 6-3 1-4 4 .5 4.5L13 20l-3.5-3.5L4 22M5.5 12.5L7 11l4.5.5 4-4 1-3',
    };
    const byId = id => msgs.find(m => m.id === id);
    const pinned = msgs.filter(m => m.pinned);
    const draft = st.draft || '';
    const left = MAX - draft.length;
    const canSend = draft.trim().length > 0 && !st.sending;
    const replyTo = st.replyTo ? byId(st.replyTo) : null;
    const whoName = m => (m.who === 'me' ? 'You' : m.who);
    const colorOf = who => (PEOPLE[who] || {}).c || t.blue;

    const doSend = () => {
      const s = this.state || {};
      const body = (s.draft || '').trim();
      if (!body || body.length > MAX || s.sending) return;
      buzz(8);
      this.setState({ sending: true });
      this.tS = setTimeout(() => {
        const s2 = this.state || {};
        if (s2.failNext) {
          buzz([20, 60, 20]);
          this.setState({ sending: false, failNext: false });
          islDo({ kind: 'err', title: 'Could not send', what: 'Your text is kept below.', retry: true });
          return;
        }
        const now = new Date();
        const hh = now.getHours(),
          mm = String(now.getMinutes()).padStart(2, '0');
        const time = (hh % 12 || 12) + ':' + mm + (hh < 12 ? ' am' : ' pm');
        setMsgs(a =>
          a.concat({
            id: 'n' + Date.now(),
            day: 'Today',
            who: 'me',
            body,
            time,
            reply: s2.replyTo || null,
            fresh: true,
          }),
        );
        setField('');
        this.setState({ sending: false, draft: '', replyTo: null });
        scrollEnd();
      }, 700);
    };
    const openSheet = id => {
      buzz(12);
      this.setState({ sheet: { kind: 'msg', id }, drag: null });
    };
    const drag = st.drag;

    const items = [];
    let prevDay = null;
    msgs.forEach((m, idx) => {
      if (m.day !== prevDay) items.push({ isDay: true, isMsg: false, day: m.day });
      const prev = idx > 0 && msgs[idx - 1].day === m.day ? msgs[idx - 1] : null;
      const next = idx < msgs.length - 1 && msgs[idx + 1].day === m.day ? msgs[idx + 1] : null;
      const mine = m.who === 'me';
      const firstOfRun = !prev || prev.who !== m.who;
      const lastOfRun = !next || next.who !== m.who;
      const q = m.reply ? byId(m.reply) : null;
      const dx = drag && drag.id === m.id ? drag.dx : 0;
      const tl = firstOfRun ? '20px' : '6px',
        bl = lastOfRun ? '6px' : '6px';
      items.push({
        isDay: false,
        isMsg: true,
        side: mine ? 'flex-end' : 'flex-start',
        gapTop: firstOfRun ? '7px' : '0',
        avSlot: !mine,
        avVis: lastOfRun ? 'visible' : 'hidden',
        avBg: colorOf(m.who),
        ini: (PEOPLE[m.who] || {}).i || '?',
        cls: 'bub' + (drag && drag.id === m.id && drag.live ? '' : ' anim') + (m.fresh ? ' new' : ''),
        dx: String(dx),
        replyOp: String(Math.max(0, Math.min(1, dx / 56))),
        moreOp: String(Math.max(0, Math.min(1, -dx / 56))),
        bg: mine ? t.action : t.other,
        fg: mine ? '#FFFFFF' : t.ink,
        radius: mine
          ? '20px ' + (firstOfRun ? '20px' : '6px') + ' ' + (lastOfRun ? '6px' : '6px') + ' 20px'
          : tl + ' 20px 20px ' + bl,
        showName: !mine && firstOfRun,
        who: m.who,
        nameC: colorOf(m.who),
        hasReply: !!q,
        qWho: q ? whoName(q) : '',
        qText: q ? q.body : '',
        qLine: mine ? 'rgba(255,255,255,.7)' : q ? colorOf(q.who) : t.blue,
        qBg: mine ? t.qMine : t.qOther,
        qName: mine ? '#FFFFFF' : q ? colorOf(q.who) : t.blue,
        body: m.body,
        time: m.time,
        pinned: !!m.pinned,
        pinC: mine ? '#FFFFFF' : t.amber,
        aria: (mine ? 'You' : m.who) + ': ' + m.body + '. Press Enter for options.',
        key: e => {
          if (e && (e.key === 'Enter' || e.key === ' ')) {
            if (e.preventDefault) e.preventDefault();
            openSheet(m.id);
          }
        },
        down: e => {
          this.px = e && e.clientX != null ? e.clientX : 0;
          this.pid = m.id;
          this.moved = false;
          clearTimeout(this.tL);
          this.tL = setTimeout(() => {
            if (this.pid === m.id && !this.moved) {
              this.pid = null;
              openSheet(m.id);
            }
          }, 480);
        },
        move: e => {
          if (this.pid !== m.id || !e || e.clientX == null) return;
          const d = Math.max(-90, Math.min(90, e.clientX - this.px));
          if (Math.abs(d) > 8) {
            this.moved = true;
            clearTimeout(this.tL);
          }
          if (this.moved) {
            const crossed = Math.abs(d) >= 56,
              was = this.state.drag && Math.abs(this.state.drag.dx) >= 56;
            if (crossed && !was) buzz(6);
            this.setState({ drag: { id: m.id, dx: d, live: true } });
          }
        },
        up: () => {
          if (this.pid !== m.id) return;
          clearTimeout(this.tL);
          this.pid = null;
          const d = this.state.drag && this.state.drag.id === m.id ? this.state.drag.dx : 0;
          this.setState({ drag: null });
          if (d >= 56) {
            this.setState({ replyTo: m.id });
            try {
              this.root.getElementById('msg').focus();
            } catch (e) {}
          } else if (d <= -56) openSheet(m.id);
        },
      });
      prevDay = m.day;
    });

    const sh = st.sheet;
    const sm = sh && sh.kind === 'msg' ? byId(sh.id) : null;
    const smMine = sm && sm.who === 'me';
    const ct = st.ct;
    const MEMBERS = [['Wanjiku M.', true], ['Achieng W.'], ['Otieno'], ['Brian K.'], ['Fatuma'], ['You']];
    return {
      t,
      faces: [['Wanjiku M.'], ['Achieng W.'], ['Otieno'], ['+3']].map(([w]) =>
        w === '+3' ? { i: '+3', c: t.surf2, fg: t.ink2 } : { i: PEOPLE[w].i, c: PEOPLE[w].c, fg: '#fff' },
      ),
      info: () => {
        buzz(6);
        this.setState({ sheet: { kind: 'info' } });
      },
      members: MEMBERS.map(([n, admin], i) => {
        const p = PEOPLE[n] || { i: 'ME', c: '#2F6BFF', base: 'amina', check: '7' };
        return {
          name: n,
          i: p.i,
          c: p.c,
          base: p.base,
          check: p.check,
          admin: !!admin,
          sep: i === 0 ? '0' : '1px solid ' + t.sep,
        };
      }),
      vote: { on: !st.voted },
      openVote: () => {
        buzz(8);
        islDo({ kind: 'go', title: 'Opening the vote', what: 'Withdraw $120.00 for new stock' });
      },
      pin: {
        on: pinned.length > 0,
        head: pinned.length > 1 ? pinned.length + ' pinned' : 'Pinned',
        text: pinned.length ? pinned[pinned.length - 1].body : '',
      },
      unpinLast: () => {
        const p = pinned[pinned.length - 1];
        if (!p) return;
        buzz(8);
        setMsgs(a => a.map(x => (x.id === p.id ? Object.assign({}, x, { pinned: false }) : x)));
      },
      items,
      reply: {
        on: !!replyTo,
        who: replyTo ? whoName(replyTo) : '',
        text: replyTo ? replyTo.body : '',
        c: replyTo && replyTo.who !== 'me' ? colorOf(replyTo.who) : t.blue,
      },
      cancelReply: () => this.setState({ replyTo: null }),
      onMsg: e => {
        const v = (e && e.target ? e.target.value : '').slice(0, MAX);
        if (v !== st.draft) this.setState({ draft: v });
      },
      onKey: e => {
        if (e && e.key === 'Enter') {
          if (e.preventDefault) e.preventDefault();
          doSend();
        }
      },
      send: () => {
        if (!canSend) return;
        doSend();
      },
      retry: () => {
        clearTimeout(this.tA);
        clearTimeout(this.tB);
        this.setState({ ct: null });
        doSend();
      },
      comp: {
        left: String(left),
        leftC: left <= 10 ? t.amber : t.ink3,
        leftAria: left + ' characters left',
        line: draft ? t.action : 'transparent',
        dis: canSend ? 'false' : 'true',
        btnBg: draft.trim() ? t.action : t.surf2,
        btnFg: draft.trim() ? '#FFFFFF' : t.ink3,
        sending: !!st.sending,
        idle: !st.sending,
      },
      sheet: {
        on: !!sh,
        isMsg: !!sm,
        isInfo: !!(sh && sh.kind === 'info'),
        title: sm ? 'Message actions' : 'Group members',
        text: sm ? sm.body : '',
        align: smMine ? 'flex-end' : 'flex-start',
        bg: smMine ? t.action : t.surf,
        fg: smMine ? '#FFFFFF' : t.ink,
        showWho: !!sm && !smMine,
        who: sm ? sm.who : '',
        whoC: sm ? colorOf(sm.who) : t.blue,
        acts: sm
          ? [
              {
                label: 'Reply',
                icon: ICON.reply,
                go: () => {
                  buzz(6);
                  this.setState({ sheet: null, replyTo: sm.id });
                },
              },
              {
                label: sm.pinned ? 'Unpin' : 'Pin',
                icon: ICON.pin,
                go: () => {
                  buzz(8);
                  const was = sm.pinned;
                  setMsgs(a => a.map(x => (x.id === sm.id ? Object.assign({}, x, { pinned: !was }) : x)));
                  this.setState({ sheet: null });
                },
              },
              {
                label: 'Copy text',
                icon: ICON.copy,
                go: () => {
                  buzz(8);
                  try {
                    navigator.clipboard && navigator.clipboard.writeText(sm.body);
                  } catch (e) {}
                  this.setState({ sheet: null });
                  islDo({
                    kind: 'copy',
                    title: 'Copied to clipboard.',
                    what: sm.body.length > 28 ? sm.body.slice(0, 27) + '…' : sm.body,
                  });
                },
              },
            ].map((a, i) => Object.assign(a, { sep: i === 0 ? '0' : '1px solid ' + t.sep }))
          : [],
      },
      closeSheet: () => this.setState({ sheet: null }),
      toast: {
        on: !!ct,
        cls: ct && ct.out ? 'isl out' : 'isl',
        title: ct ? ct.title : '',
        what: ct ? ct.what : '',
        retry: !!(ct && ct.retry),
        icBg: !ct ? '' : ct.kind === 'err' ? '#F0524D' : ct.kind === 'copy' ? '#36C26A' : '#2F6BFF',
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
              gap: '8px',
              padding: '4px 12px 10px 4px',
              borderBottom: `1px solid ${v.t.sep}`,
            }}
          >
            <button
              className="press"
              aria-label="Back to Mama Mboga Chama"
              style={{
                flex: 'none',
                height: '44px',
                padding: '0 4px',
                borderRadius: '999px',
                border: '0',
                background: 'transparent',
                color: v.t.blue,
                display: 'flex',
                alignItems: 'center',
              }}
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
                <path d="M15 6l-6 6 6 6"></path>
              </svg>
            </button>
            <button
              className="press"
              onClick={v.info}
              aria-label="Group info"
              style={{
                flex: '1',
                minWidth: '0',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '0',
                border: '0',
                background: 'transparent',
                color: v.t.ink,
                font: 'inherit',
                textAlign: 'left',
              }}
            >
              <span
                style={{
                  flex: 'none',
                  width: '40px',
                  height: '40px',
                  borderRadius: '13px',
                  background: '#E39B2D',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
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
                  <path d="M12 14.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2zM12 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM4.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8.6 5.2a8.2 8.2 0 0 0-4.5 7.9M15.4 5.2a8.2 8.2 0 0 1 4.5 7.9M8 20.6a8.2 8.2 0 0 0 8 0"></path>
                </svg>
              </span>
              <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '1px' }}>
                <b style={{ fontSize: '16px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {'Mama Mboga Chama'}
                </b>
                <span className="num" style={{ fontSize: '12px', color: v.t.ink3 }}>
                  {'6 members · $1,240.00 pooled'}
                </span>
              </span>
            </button>
            <span className="stack" aria-hidden="true">
              {v.faces.map((f, i) => (
                <Fragment key={i}>
                  <span className="av" style={{ background: f.c, color: f.fg, border: `2px solid ${v.t.bg}` }}>
                    {f.i}
                  </span>
                </Fragment>
              ))}
            </span>
          </div>
          {v.vote.on && (
            <>
              <div
                className="ctxIn"
                style={{
                  flex: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  margin: '10px 12px 0',
                  padding: '10px 8px 10px 10px',
                  borderRadius: '16px',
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
                <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '1px' }}>
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                      fontWeight: '800',
                      color: v.t.amber,
                    }}
                  >
                    <span
                      className="pulse"
                      style={{ width: '7px', height: '7px', borderRadius: '999px', background: v.t.amber }}
                    ></span>
                    {'Vote open'}
                  </span>
                  <span
                    style={{
                      fontSize: '13.5px',
                      fontWeight: '600',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {'Withdraw $120.00 for new stock'}
                  </span>
                </span>
                <button
                  className="press"
                  onClick={v.openVote}
                  style={{
                    flex: 'none',
                    height: '34px',
                    padding: '0 14px',
                    borderRadius: '999px',
                    border: '0',
                    background: v.t.action,
                    color: '#fff',
                    font: 'inherit',
                    fontSize: '13px',
                    fontWeight: '700',
                  }}
                >
                  {'Vote'}
                </button>
              </div>
            </>
          )}
          {v.pin.on && (
            <>
              <div
                style={{
                  flex: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  margin: '8px 12px 0',
                  padding: '7px 6px 7px 12px',
                  borderRadius: '14px',
                  background: v.t.amberBg,
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill={v.t.amber}
                  aria-hidden="true"
                  style={{ flex: 'none' }}
                >
                  <path d="M15 3l6 6-3 1-4 4 .5 4.5L13 20l-3.5-3.5L4 22l-.5-.5 5.5-5.5L5.5 12.5 7 11l4.5.5 4-4 1-3z"></path>
                </svg>
                <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: '800', color: v.t.amber }}>{v.pin.head}</span>
                  <span
                    style={{
                      fontSize: '13.5px',
                      color: v.t.ink,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {v.pin.text}
                  </span>
                </span>
                <button
                  className="press"
                  onClick={v.unpinLast}
                  aria-label="Unpin latest message"
                  style={{
                    flex: 'none',
                    width: '34px',
                    height: '34px',
                    borderRadius: '999px',
                    border: '0',
                    background: 'transparent',
                    color: v.t.ink3,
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
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18"></path>
                  </svg>
                </button>
              </div>
            </>
          )}
          <div
            id="thread"
            className="scr"
            style={{
              flex: '1',
              minHeight: '0',
              overflow: 'auto',
              padding: '12px 12px 10px',
              display: 'flex',
              flexDirection: 'column',
              gap: '3px',
            }}
          >
            <span style={{ marginTop: 'auto' }}></span>
            {v.items.map((m, i) => (
              <Fragment key={i}>
                {m.isDay && (
                  <>
                    <span
                      style={{
                        alignSelf: 'center',
                        margin: '10px 0 6px',
                        padding: '4px 12px',
                        borderRadius: '999px',
                        background: v.t.surf2,
                        fontSize: '12px',
                        fontWeight: '700',
                        color: v.t.ink3,
                      }}
                    >
                      {m.day}
                    </span>
                  </>
                )}
                {m.isMsg && (
                  <>
                    <div
                      className="bw"
                      style={{ justifyContent: m.side, marginTop: m.gapTop }}
                      onPointerDown={m.down}
                      onPointerMove={m.move}
                      onPointerUp={m.up}
                      onPointerLeave={m.up}
                      onPointerCancel={m.up}
                    >
                      {' '}
                      <span
                        className="swipeIc"
                        style={{ left: '2px', background: v.t.surf2, color: v.t.blue, opacity: m.replyOp }}
                        aria-hidden="true"
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5V20"></path>
                        </svg>
                      </span>{' '}
                      <span
                        className="swipeIc"
                        style={{ right: '2px', background: v.t.surf2, color: v.t.ink2, opacity: m.moreOp }}
                        aria-hidden="true"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="5" cy="12" r="2"></circle>
                          <circle cx="12" cy="12" r="2"></circle>
                          <circle cx="19" cy="12" r="2"></circle>
                        </svg>
                      </span>{' '}
                      {m.avSlot && (
                        <>
                          <span
                            className="av"
                            style={{
                              width: '28px',
                              height: '28px',
                              fontSize: '11px',
                              background: m.avBg,
                              visibility: m.avVis,
                              transform: `translateX(${m.dx}px)`,
                            }}
                            aria-hidden="true"
                          >
                            {m.ini}
                          </span>
                        </>
                      )}{' '}
                      <div
                        className={m.cls}
                        role="button"
                        tabIndex={0}
                        aria-label={m.aria}
                        onKeyDown={m.key}
                        style={{
                          transform: `translateX(${m.dx}px)`,
                          background: m.bg,
                          color: m.fg,
                          borderRadius: m.radius,
                        }}
                      >
                        {' '}
                        {m.showName && (
                          <>
                            <b
                              style={{
                                display: 'block',
                                fontSize: '12.5px',
                                fontWeight: '800',
                                color: m.nameC,
                                marginBottom: '1px',
                              }}
                            >
                              {m.who}
                            </b>
                          </>
                        )}{' '}
                        {m.hasReply && (
                          <>
                            <span
                              style={{
                                display: 'block',
                                margin: '2px 0 5px',
                                padding: '5px 9px',
                                borderRadius: '8px',
                                borderLeft: `3px solid ${m.qLine}`,
                                background: m.qBg,
                                fontSize: '13px',
                                lineHeight: '1.35',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              <b style={{ display: 'block', fontSize: '11.5px', color: m.qName }}>{m.qWho}</b>
                              <span style={{ opacity: '.85' }}>{m.qText}</span>
                            </span>
                          </>
                        )}{' '}
                        <span>{m.body}</span>{' '}
                        <span
                          className="num"
                          style={{
                            float: 'right',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            margin: '6px 0 0 10px',
                            fontSize: '11px',
                            fontWeight: '600',
                            opacity: '.7',
                          }}
                        >
                          {m.pinned && (
                            <>
                              <svg width="11" height="11" viewBox="0 0 24 24" fill={m.pinC} aria-label="Pinned">
                                <path d="M15 3l6 6-3 1-4 4 .5 4.5L13 20l-3.5-3.5L4 22l-.5-.5 5.5-5.5L5.5 12.5 7 11l4.5.5 4-4 1-3z"></path>
                              </svg>
                            </>
                          )}
                          {m.time}
                        </span>{' '}
                      </div>{' '}
                    </div>
                  </>
                )}
              </Fragment>
            ))}
          </div>
          {v.reply.on && (
            <>
              <div
                className="slideUp"
                style={{
                  flex: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  margin: '0 12px',
                  padding: '8px 6px 8px 12px',
                  borderRadius: '14px 14px 4px 4px',
                  background: v.t.surf,
                  borderLeft: `3px solid ${v.reply.c}`,
                }}
              >
                <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
                  <b style={{ fontSize: '12px', color: v.reply.c }}>
                    {'Replying to '}
                    {v.reply.who}
                  </b>
                  <span
                    style={{
                      fontSize: '13.5px',
                      color: v.t.ink3,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {v.reply.text}
                  </span>
                </span>
                <button
                  className="press"
                  onClick={v.cancelReply}
                  aria-label="Cancel reply"
                  style={{
                    flex: 'none',
                    width: '32px',
                    height: '32px',
                    borderRadius: '999px',
                    border: '0',
                    background: 'transparent',
                    color: v.t.ink3,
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
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18"></path>
                  </svg>
                </button>
              </div>
            </>
          )}
          <div style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px 26px' }}>
            <div
              style={{
                flex: '1',
                minWidth: '0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                height: '46px',
                padding: '0 14px 0 16px',
                borderRadius: '999px',
                background: v.t.surf,
                border: `1.5px solid ${v.comp.line}`,
              }}
            >
              <input
                id="msg"
                className="msgIn"
                type="text"
                maxLength={66}
                enterKeyHint="send"
                autoComplete="off"
                aria-label="Message the group"
                placeholder="Message the group…"
                onInput={v.onMsg}
                onKeyDown={v.onKey}
                style={{ color: v.t.ink }}
              />
              <span
                className="num mono"
                aria-label={v.comp.leftAria}
                style={{ flex: 'none', fontSize: '12px', color: v.comp.leftC }}
              >
                {v.comp.left}
              </span>
            </div>
            <button
              className="press"
              onClick={v.send}
              aria-label="Send message"
              aria-disabled={v.comp.dis}
              style={{
                flex: 'none',
                width: '46px',
                height: '46px',
                borderRadius: '999px',
                border: '0',
                background: v.comp.btnBg,
                color: v.comp.btnFg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {v.comp.sending && (
                <>
                  <span className="spin"></span>
                </>
              )}
              {v.comp.idle && (
                <>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 19V5M6 11l6-6 6 6"></path>
                  </svg>
                </>
              )}
            </button>
          </div>
          {v.sheet.on && (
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
                  aria-label={v.sheet.title}
                  style={{
                    background: v.t.sheetBg,
                    borderRadius: '28px 28px 0 0',
                    padding: '10px 14px 28px',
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
                  {v.sheet.isMsg && (
                    <>
                      <div
                        style={{
                          alignSelf: v.sheet.align,
                          maxWidth: '80%',
                          padding: '9px 13px',
                          borderRadius: '18px',
                          background: v.sheet.bg,
                          color: v.sheet.fg,
                          fontSize: '15px',
                          lineHeight: '1.38',
                        }}
                      >
                        {v.sheet.showWho && (
                          <>
                            <b style={{ display: 'block', fontSize: '12.5px', color: v.sheet.whoC }}>{v.sheet.who}</b>
                          </>
                        )}
                        {v.sheet.text}
                      </div>
                      <div style={{ borderRadius: '18px', background: v.t.surf, overflow: 'hidden' }}>
                        {' '}
                        {v.sheet.acts.map((a, i) => (
                          <Fragment key={i}>
                            <button
                              className="press"
                              onClick={a.go}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '14px',
                                width: '100%',
                                height: '54px',
                                padding: '0 16px',
                                border: '0',
                                borderTop: a.sep,
                                background: 'transparent',
                                color: v.t.ink,
                                font: 'inherit',
                                fontSize: '16px',
                                fontWeight: '600',
                                textAlign: 'left',
                              }}
                            >
                              <span style={{ flex: '1' }}>{a.label}</span>
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke={v.t.ink2}
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d={a.icon}></path>
                              </svg>
                            </button>
                          </Fragment>
                        ))}{' '}
                      </div>
                    </>
                  )}
                  {v.sheet.isInfo && (
                    <>
                      <b style={{ padding: '0 6px', fontSize: '18px', fontWeight: '800' }}>{'6 members'}</b>
                      <div style={{ borderRadius: '18px', background: v.t.surf, overflow: 'hidden' }}>
                        {' '}
                        {v.members.map((p, i) => (
                          <Fragment key={i}>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '10px 14px',
                                borderTop: p.sep,
                              }}
                            >
                              <span
                                className="av"
                                style={{ width: '34px', height: '34px', fontSize: '12px', background: p.c }}
                              >
                                {p.i}
                              </span>
                              <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                                <b style={{ fontSize: '15px' }}>{p.name}</b>
                                <span className="mono" style={{ fontSize: '12px', color: v.t.ink3 }}>
                                  {p.base}
                                  <span style={{ color: v.t.green }}>{p.check}</span>
                                </span>
                              </span>
                              {p.admin && (
                                <>
                                  <span style={{ fontSize: '12px', fontWeight: '700', color: v.t.ink3 }}>
                                    {'Created it'}
                                  </span>
                                </>
                              )}
                            </div>
                          </Fragment>
                        ))}{' '}
                      </div>
                    </>
                  )}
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
                {v.toast.retry && (
                  <>
                    <button className="isl-btn" onClick={v.retry}>
                      {'Retry'}
                    </button>
                  </>
                )}{' '}
              </div>
            </>
          )}
        </div>
      </>
    );
  }
}

export default GroupChat;
