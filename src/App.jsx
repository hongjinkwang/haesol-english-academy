import React from "react";
import "./styles.css";

import { PublicLanding } from "./public.jsx";

import {
  PortalHome,
  PortalHomework,
  PortalExams,
  PortalNotices,
  PortalMore,
  ChatPanel,
  Dialog,
} from "./screens.jsx";

import {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRadio,
  TweakText,
} from "./tweaks-panel.jsx";

import {
  IconHome,
  IconBook,
  IconExam,
  IconBell,
  IconMenu,
  IconUser,
  IconClose,
  IconChat,
} from "./icons.jsx";

// Root app: top nav, view router (public landing vs portal), tweaks, chat & dialog state

const PALETTES = {
  coast: { name: '바다·모래', bg: '#F6F0E6', bg2: '#EFE7D6', primary: '#1F4E66', primary2: '#16384B', primarySoft: '#E6EEF2', accent: '#C76A4A', accentSoft: '#F6E4D9', card: '#FFFDF8', line: '#ECE3D2' },
  pine:  { name: '솔숲·이끼', bg: '#F1EFE5', bg2: '#E8E4D4', primary: '#3D5641', primary2: '#2D4030', primarySoft: '#E5EBE2', accent: '#B85C3B', accentSoft: '#F3DECF', card: '#FCFBF6', line: '#E5E1D2' },
  dawn:  { name: '새벽·하늘', bg: '#F1EEEA', bg2: '#E7E2DA', primary: '#2D4A78', primary2: '#1F345A', primarySoft: '#E6ECF4', accent: '#A85A6A', accentSoft: '#F2DDE2', card: '#FCFAF7', line: '#E5DFD6' },
};

function applyPalette(paletteKey) {
  const p = PALETTES[paletteKey] || PALETTES.coast;
  const r = document.documentElement.style;
  r.setProperty('--bg', p.bg);
  r.setProperty('--bg-2', p.bg2);
  r.setProperty('--primary', p.primary);
  r.setProperty('--primary-2', p.primary2);
  r.setProperty('--primary-soft', p.primarySoft);
  r.setProperty('--accent', p.accent);
  r.setProperty('--accent-soft', p.accentSoft);
  r.setProperty('--card', p.card);
  r.setProperty('--line', p.line);
}

const TABS = [
  { id: 'home', icon: IconHome, label: '홈' },
  { id: 'homework', icon: IconBook, label: '숙제' },
  { id: 'exams', icon: IconExam, label: '시험' },
  { id: 'notices', icon: IconBell, label: '알림' },
  { id: 'more', icon: IconMenu, label: '더보기' },
];

function TopNav({ view, setView, portalTab, setPortalTab, academyName, onLogin, onScrollTo, mobileOpen, setMobileOpen }) {
  const linksPublic = [
    { id: 'about', label: '소개' },
    { id: 'programs', label: '프로그램' },
    { id: 'support', label: '시험 지원' },
    { id: 'notices', label: '공지' },
    { id: 'contact', label: '문의' },
  ];

  return (
    <header className="topnav">
      <div className="container topnav-inner">
        <button className="brand" onClick={() => { setView('public'); setMobileOpen(false); setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 10); }}>
          <div className="brand-glyph serif">海</div>
          <div style={{ textAlign: 'left' }}>
            <div className="brand-name">{academyName}</div>
            <div className="brand-tag">HAESOL ENGLISH</div>
          </div>
        </button>

        {view === 'public' && (
          <nav className="topnav-links" aria-label="public">
            {linksPublic.map((l) => (
              <button key={l.id} onClick={() => onScrollTo(l.id)}>{l.label}</button>
            ))}
          </nav>
        )}

        {view === 'portal' && (
          <nav className="topnav-links" aria-label="portal">
            {TABS.map((t) => (
              <button key={t.id} className={portalTab === t.id ? 'active' : ''} onClick={() => setPortalTab(t.id)}>{t.label}</button>
            ))}
          </nav>
        )}

        <div className="topnav-spacer"></div>

        <div className="topnav-cta">
          {view === 'public' ? (
            <button className="btn btn-pri btn-sm" onClick={onLogin}><IconUser size={14} sw={2} />학부모 포털</button>
          ) : (
            <>
              <button className="btn btn-ghost btn-sm" onClick={() => setView('public')}>학원 홈으로</button>
            </>
          )}
          <button className="topnav-burger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="menu">
            {mobileOpen ? <IconClose size={20} /> : <IconMenu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="topnav-drawer">
          {view === 'public'
            ? linksPublic.map((l) => (
                <button key={l.id} onClick={() => { onScrollTo(l.id); setMobileOpen(false); }}>{l.label}</button>
              ))
            : TABS.map((t) => (
                <button key={t.id} className={portalTab === t.id ? 'active' : ''} onClick={() => { setPortalTab(t.id); setMobileOpen(false); }}>{t.label}</button>
              ))
          }
          <div style={{ height: 1, background: 'var(--line)', margin: '12px 4px' }}></div>
          {view === 'public' ? (
            <button onClick={() => { onLogin(); setMobileOpen(false); }} style={{ color: 'var(--primary)', fontWeight: 700 }}>학부모 포털 로그인 →</button>
          ) : (
            <button onClick={() => { setView('public'); setMobileOpen(false); }} style={{ color: 'var(--primary)', fontWeight: 700 }}>← 학원 홈페이지로</button>
          )}
        </div>
      )}
    </header>
  );
}

function Sidebar({ portalTab, setPortalTab, onMessage }) {
  const counts = { homework: 4, notices: 2 };
  return (
    <aside className="sidebar">
      <div className="who">
        <div className="h">민준·서연 어머님</div>
        <div className="s">학부모 포털 · 2자녀</div>
      </div>
      {TABS.map((t) => (
        <button key={t.id} className={`nav-item ${portalTab === t.id ? 'active' : ''}`} onClick={() => setPortalTab(t.id)}>
          <t.icon size={20} sw={portalTab === t.id ? 2 : 1.7} />
          <span>{t.label}</span>
          {counts[t.id] ? <span className="badge">{counts[t.id]}</span> : null}
        </button>
      ))}
      <div style={{ height: 1, background: 'var(--line)', margin: '12px 14px' }}></div>
      <button className="nav-item" onClick={onMessage}>
        <IconChat size={20} sw={1.7} />
        <span>선생님께 메시지</span>
      </button>
    </aside>
  );
}

function BottomTab({ portalTab, setPortalTab }) {
  return (
    <nav className="tabbar" aria-label="mobile-tabs">
      {TABS.map((t) => (
        <button key={t.id} className={`tab ${portalTab === t.id ? 'active' : ''}`} onClick={() => { setPortalTab(t.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <t.icon size={22} sw={portalTab === t.id ? 2 : 1.7} />
          <span>{t.label}</span>
        </button>
      ))}
    </nav>
  );
}

function App() {
  const [tweaks, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "palette": "coast",
    "academyName": "유선두마리어학원",
    "startView": "public"
  }/*EDITMODE-END*/);

  const [view, setView] = React.useState(tweaks.startView || 'public');
  const [portalTab, setPortalTab] = React.useState('home');
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [dialog, setDialog] = React.useState(null);  // { kind, item }
  const [chat, setChat] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  React.useEffect(() => { applyPalette(tweaks.palette); }, [tweaks.palette]);

  // When user re-saves "startView" via tweaks, switch to it
  React.useEffect(() => {
    if (tweaks.startView && tweaks.startView !== view) setView(tweaks.startView);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tweaks.startView]);

  function showToast(t) {
    setToast(t);
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => setToast(null), 2200);
  }
  function open(kind, item) { setDialog({ kind, item }); }
  function scrollTo(id) {
    if (view !== 'public') { setView('public'); setTimeout(() => doScroll(id), 60); return; }
    doScroll(id);
  }
  function doScroll(id) {
    const el = document.getElementById(id);
    if (el) { const top = el.getBoundingClientRect().top + window.scrollY - 60; window.scrollTo({ top, behavior: 'smooth' }); }
  }
  function enterPortal() {
    setView('portal');
    setPortalTab('home');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  return (
    <>
      <TopNav
        view={view} setView={setView}
        portalTab={portalTab} setPortalTab={setPortalTab}
        academyName={tweaks.academyName}
        onLogin={enterPortal}
        onScrollTo={scrollTo}
        mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}
      />

      {view === 'public' ? (
        <PublicLanding academyName={tweaks.academyName} onEnterPortal={enterPortal} onScrollTo={scrollTo} />
      ) : (
        <div className="portal" data-screen-label={`portal-${portalTab}`}>
          <div className="portal-shell">
            <Sidebar portalTab={portalTab} setPortalTab={setPortalTab} onMessage={() => setChat(true)} />
            <main className="portal-main">
              {portalTab === 'home' && (
                <PortalHome
                  academyName={tweaks.academyName}
                  onOpen={open}
                  onMessage={() => setChat(true)}
                  onNavTab={setPortalTab}
                />
              )}
              {portalTab === 'homework' && <PortalHomework onOpen={open} />}
              {portalTab === 'exams' && <PortalExams onOpen={open} />}
              {portalTab === 'notices' && <PortalNotices onOpen={open} />}
              {portalTab === 'more' && <PortalMore academyName={tweaks.academyName} onMessage={() => setChat(true)} />}
            </main>
          </div>
          <BottomTab portalTab={portalTab} setPortalTab={setPortalTab} />
        </div>
      )}

      {dialog && <Dialog kind={dialog.kind} item={dialog.item} onClose={() => setDialog(null)} onToast={showToast} />}
      {chat && <ChatPanel onClose={() => setChat(false)} />}
      {toast && <div className="toast">{toast}</div>}

      <TweaksPanel>
        <TweakSection label="컬러 팔레트" />
        <TweakRadio
          label="테마"
          value={tweaks.palette}
          onChange={(v) => setTweak('palette', v)}
          options={[
            { value: 'coast', label: '바다·모래' },
            { value: 'pine', label: '솔숲·이끼' },
            { value: 'dawn', label: '새벽·하늘' },
          ]}
        />
        <TweakSection label="시작 화면" />
        <TweakRadio
          label="기본 뷰"
          value={tweaks.startView}
          onChange={(v) => { setTweak('startView', v); setView(v); }}
          options={[
            { value: 'public', label: '학원 홈' },
            { value: 'portal', label: '학부모 포털' },
          ]}
        />
        <TweakSection label="브랜딩" />
        <TweakText label="학원 이름" value={tweaks.academyName} onChange={(v) => setTweak('academyName', v)} />
      </TweaksPanel>
    </>
  );
}

export default App;
