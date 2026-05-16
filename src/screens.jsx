// Parent portal screens — responsive (sidebar + grid on desktop, stacked on mobile)

import React from "react";

import {
  IconBell,
  IconCalendar,
  IconCard,
  IconChat,
  IconCheck,
  IconChevL,
  IconChevR,
  IconClock,
  IconClose,
  IconGlobe,
  IconHeart,
  IconLoc,
  IconPaper,
  IconPhone,
  IconSend,
  IconShield,
} from "./icons.jsx";

const STUDENTS = [
{ id: 's1', name: '주원', full: '임주원', school: '후포중학교', grade: '중1', cls: '중등 심화 B반', color: 'av-b', teacher: '이수정 선생님', attend: { v: 11, of: 12 }, hwRate: 92, words: { v: 38, of: 40 } },
{ id: 's2', name: '예솔', full: '임예솔', school: '후포초등학교', grade: '초4', cls: '초등 회화 A반', color: 'av-a', teacher: '박지훈 선생님', attend: { v: 12, of: 12 }, hwRate: 10, words: { v: 5, of: 20 } }];


const TODAY_CLASSES = [
{ id: 'c1', student: '주원', cls: '중등 심화 B반', time: '오후 5:00 – 6:30', room: '2층 바다교실', teacher: '이수정 선생님', status: '출석 완료', statusKind: 'good' },
{ id: 'c2', student: '예솔', cls: '초등 회화 A반', time: '오후 4:00 – 5:00', room: '1층 모래교실', teacher: '박지훈 선생님', status: '하원 완료', statusKind: 'good' }];


const HOMEWORK = [
{ id: 'h1', student: '주원', cls: '중등 심화 B반', title: 'Unit 7 단어 시험 대비', detail: '단어 40개 암기 · 본문 1회 음독', due: '내일 (수)', status: '진행 중', kind: 'warn', progress: 0.4 },
{ id: 'h2', student: '주원', cls: '중등 심화 B반', title: '서술형 워크북 p.84–87', detail: '본문 해석 + 문법 빈칸 채우기', due: '5/18 (월)', status: '미시작', kind: 'neutral', progress: 0 },
{ id: 'h3', student: '예솔', cls: '초등 회화 A반', title: 'Reading Stars 2 — Lesson 6', detail: '음원 듣고 따라 읽기 (3회)', due: '오늘 (화)', status: '완료', kind: 'good', progress: 1 },
{ id: 'h4', student: '예솔', cls: '초등 회화 A반', title: '오늘의 일기 (영어 3문장)', detail: '주말에 한 일에 대해 자유롭게', due: '5/17 (일)', status: '제출 대기', kind: 'warn', progress: 0.7 }];


const EXAMS = [
{ id: 'e1', school: '후포중학교', who: '주원', name: '1학기 중간고사', subject: '영어', date: '2026.05.27 (수)', dleft: 11, scope: '교과서 Lesson 5–7, 부교재 Unit 3', tone: 'accent', tip: '내신 대비 보충 5/20부터 매일 30분씩 진행됩니다.' },
{ id: 'e2', school: '후포초등학교', who: '예솔', name: '단원평가', subject: '영어 Lesson 4', date: '2026.05.22 (금)', dleft: 6, scope: '인사 표현 + 단어 20개', tone: 'gold', tip: '학원에서 모의평가지 받으셨어요.' }];


const NOTICES = [
{ id: 'n1', tag: '학원', tagKind: '', title: '5월 시간표 변경 안내 (스승의 날)', body: '5월 15일(목) 스승의 날은 정상 수업합니다. 단, 셔틀 운행 시간이 10분씩 늦춰집니다.', when: '오늘 오전 9:14', pinned: true },
{ id: 'n2', tag: '해솔중', tagKind: 'accent', title: '중간고사 대비 보충 수업 시작', body: '5월 20일(화)부터 중2 심화반은 매일 30분 추가 보충이 진행됩니다.', when: '어제', pinned: true },
{ id: 'n3', tag: '학원', tagKind: '', title: '6월 학부모 상담 주간 안내', body: '6월 첫째 주(6/1–6/5) 학부모 상담을 진행합니다. 이번 주 중 예약 부탁드립니다.', when: '5월 13일' },
{ id: 'n4', tag: '바닷가초', tagKind: 'gold', title: '단원평가 일정 변경', body: '서연이의 영어 단원평가가 5/20 → 5/22로 변경되었습니다.', when: '5월 12일' },
{ id: 'n5', tag: '학원', tagKind: '', title: '여름 특강 사전 안내', body: '7월 21일부터 4주간 여름 특강이 진행됩니다. 신청은 6월 말부터입니다.', when: '5월 10일' }];


const MESSAGES_INIT = [
{ side: 'in', text: '안녕하세요 어머님, 오늘 민준이 수업 잘 마쳤습니다. 단어 시험에서 38/40 받았어요. 정말 열심히 했습니다 :)', when: '오늘 18:42' },
{ side: 'out', text: '선생님 감사합니다 ☺️ 집에서도 칭찬 많이 해주겠습니다.', when: '오늘 18:50' },
{ side: 'in', text: '네 그리고 내일 단어 시험 범위는 Unit 7 단어 40개입니다. 워크북 p.84–87도 함께 봐주시면 좋아요.', when: '오늘 18:51' },
{ side: 'out', text: '알겠습니다. 오늘 저녁에 같이 봐볼게요.', when: '오늘 19:02' }];


// ──────────────────────────────────────────────────────────────
// PORTAL HOME
// ──────────────────────────────────────────────────────────────
function PortalHome({ academyName, onOpen, onMessage, onNavTab }) {
  return (
    <>
      <div className="summary-hero">
        <div className="greet">2026년 5월 16일 (화) · 안녕하세요</div>
        <h2>주원·예솔 어머님,<br />오늘도 좋은 하루 보내세요.</h2>
        <div className="summary-stats">
          <div><span className="n num">2</span><span className="l">오늘의 수업 · 모두 완료</span></div>
          <div className="div"></div>
          <div><span className="n num">3<span style={{ fontSize: 18, opacity: 0.7 }}>/4</span></span><span className="l">이번 주 숙제</span></div>
          <div className="div"></div>
          <div><span className="n num">2</span><span className="l">다가오는 시험</span></div>
          <div className="div"></div>
          <div><span className="n num">2</span><span className="l">새 알림</span></div>
        </div>
      </div>

      <div className="spacer-24"></div>

      {/* Students row */}
      <div className="pgrid pgrid-students">
        {STUDENTS.map((s) =>
        <button key={s.id} className="card" onClick={() => onOpen('student', s)} style={{ cursor: 'pointer', textAlign: 'left' }}>
            <div className="student-card">
              <div className={`av ${s.color}`}>{s.name.slice(-1)}</div>
              <div className="body">
                <div className="h">{s.full}</div>
                <div className="meta">{s.school} · {s.grade} · {s.cls}</div>
                <div className="stats">
                  <div>
                    <div className="n num">{s.attend.v}<span style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 500 }}>/{s.attend.of}</span></div>
                    <div className="l">출석</div>
                  </div>
                  <div>
                    <div className="n num">{s.hwRate}%</div>
                    <div className="l">숙제 완료율</div>
                  </div>
                  <div>
                    <div className="n num">{s.words.v}<span style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 500 }}>/{s.words.of}</span></div>
                    <div className="l">최근 단어</div>
                  </div>
                </div>
              </div>
            </div>
          </button>
        )}
      </div>

      <div className="spacer-24"></div>

      <div className="pgrid pgrid-2">
        {/* Today schedule */}
        <div className="card">
          <div className="scard-h">
            <h3>오늘 일정</h3>
            <span style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>5월 16일 (화)</span>
          </div>
          {TODAY_CLASSES.map((c) =>
          <div key={c.id} className="lrow">
              <div className={`av ${c.student === '주원' ? 'av-b' : 'av-a'}`} style={{ width: 36, height: 36, borderRadius: 11, display: 'grid', placeItems: 'center', fontFamily: 'Noto Serif KR, serif', fontWeight: 700 }}>{c.student[0]}</div>
              <div className="lbl">
                <div className="t1">{c.cls}</div>
                <div className="t2">{c.time} · {c.room} · {c.teacher}</div>
              </div>
              <span className={`tag ${c.statusKind}`}>{c.status}</span>
            </div>
          )}
        </div>

        {/* Upcoming exam (compact) */}
        <div className="card" style={{ background: 'linear-gradient(160deg, #FAF1E2, var(--bg-2))', borderColor: 'transparent' }}>
          <div className="scard-h">
            <h3>다가오는 시험</h3>
            <button className="more" onClick={() => onNavTab('exams')}>전체보기</button>
          </div>
          {EXAMS.map((e) =>
          <button key={e.id} onClick={() => onOpen('exam', e)} style={{ background: 'none', border: 0, padding: '12px 0', borderTop: '1px solid var(--line)', display: 'flex', gap: 14, alignItems: 'center', cursor: 'pointer', width: '100%', textAlign: 'left' }}>
              <div style={{ minWidth: 56, textAlign: 'center' }}>
                <div className="num serif" style={{ fontSize: 24, fontWeight: 700, color: e.tone === 'accent' ? 'var(--accent)' : 'var(--gold)', letterSpacing: '-0.02em', lineHeight: 1 }}>D-{e.dleft}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }} className="num">{e.date.slice(5, 10)}</div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                  <span className={`tag ${e.tone}`}>{e.school}</span>
                  <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>{e.who}</span>
                </div>
                <div style={{ fontFamily: 'Noto Serif KR, serif', fontSize: 15.5, fontWeight: 700, letterSpacing: '-0.01em' }}>{e.name}</div>
              </div>
            </button>
          )}
        </div>
      </div>

      <div className="spacer-24"></div>

      <div className="pgrid pgrid-2">
        {/* Homework summary */}
        <div className="card">
          <div className="scard-h">
            <h3>이번 주 숙제</h3>
            <button className="more" onClick={() => onNavTab('homework')}>전체보기</button>
          </div>
          {HOMEWORK.slice(0, 4).map((h) =>
          <button key={h.id} onClick={() => onOpen('homework', h)} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', width: '100%', textAlign: 'left' }}>
              <div className="lrow">
                <div className={`av ${h.student === '주원' ? 'av-b' : 'av-a'}`} style={{ width: 32, height: 32, fontSize: 12, borderRadius: 9, display: 'grid', placeItems: 'center', fontFamily: 'Noto Serif KR, serif', fontWeight: 700 }}>{h.student.slice(-1)}</div>
                <div className="lbl">
                  <div className="t1 ellipsis">{h.title}</div>
                  <div className="t2">마감 · {h.due}</div>
                </div>
                <span className={`tag ${h.kind}`}>{h.status}</span>
              </div>
            </button>
          )}
        </div>

        {/* Recent notices */}
        <div className="card">
          <div className="scard-h">
            <h3>최근 알림</h3>
            <button className="more" onClick={() => onNavTab('notices')}>전체보기</button>
          </div>
          {NOTICES.slice(0, 3).map((n) =>
          <button key={n.id} onClick={() => onOpen('notice', n)} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', width: '100%', textAlign: 'left' }}>
              <div className="notice-row">
                <div className="nl">
                  <div className="meta">
                    <span className={`tag ${n.tagKind}`}>{n.tag}</span>
                    {n.pinned && <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>· 고정</span>}
                    <span className="when">{n.when}</span>
                  </div>
                  <div className="nh ellipsis">{n.title}</div>
                  <div className="nb">{n.body}</div>
                </div>
              </div>
            </button>
          )}
        </div>
      </div>

      <div className="spacer-24"></div>

      <div className="card" style={{ background: 'var(--card)', display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--primary-soft)', display: 'grid', placeItems: 'center', color: 'var(--primary)', flexShrink: 0 }}>
          <IconChat size={20} sw={1.8} />
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontWeight: 700, fontSize: 15.5 }}>선생님과 직접 대화하세요</div>
          <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 4 }}>이수정 · 박지훈 선생님 모두 평균 30분 내에 답변드립니다.</div>
        </div>
        <button className="btn btn-pri" onClick={onMessage}><IconChat size={16} />메시지 보내기</button>
      </div>
    </>);

}

// ──────────────────────────────────────────────────────────────
// HOMEWORK
// ──────────────────────────────────────────────────────────────
function PortalHomework({ onOpen }) {
  const [filter, setFilter] = React.useState('all');
  const filtered = HOMEWORK.filter((h) =>
  filter === 'all' ? true : filter === 'min' ? h.student === '주원' : h.student === '예솔');
  const done = HOMEWORK.filter((h) => h.status === '완료').length;
  return (
    <>
      <div className="portal-h" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1>숙제</h1>
          <div className="sub">이번 주 · {done}/{HOMEWORK.length}건 완료</div>
        </div>
        <div className="seg">
          <button className={filter === 'all' ? 'on' : ''} onClick={() => setFilter('all')}>전체</button>
          <button className={filter === 'min' ? 'on' : ''} onClick={() => setFilter('min')}>주원</button>
          <button className={filter === 'seo' ? 'on' : ''} onClick={() => setFilter('seo')}>예솔</button>
        </div>
      </div>

      <div className="hw-grid">
        {filtered.map((h) =>
        <button key={h.id} className="hw-item" onClick={() => onOpen('homework', h)}>
            <div className="top">
              <div className="who">
                <div className={`av ${h.student === '주원' ? 'av-b' : 'av-a'}`}>{h.student.slice(-1)}</div>
                <div className="c">{h.cls}</div>
              </div>
              <span className={`tag ${h.kind}`}>{h.status}</span>
            </div>
            <h4>{h.title}</h4>
            <div className="d">{h.detail}</div>
            <div className="foot">
              <div className="prog" style={{ flex: 1 }}>
                <i style={{ width: `${h.progress * 100}%`, background: h.kind === 'good' ? 'var(--good)' : h.kind === 'warn' ? 'var(--warn)' : 'var(--primary)' }}></i>
              </div>
              <div className="due">마감 · {h.due}</div>
            </div>
          </button>
        )}
      </div>

      <div className="spacer-24"></div>
      <div className="card" style={{ background: 'var(--primary-soft)', borderColor: 'transparent', display: 'flex', gap: 14, alignItems: 'center' }}>
        <IconHeart size={20} stroke="var(--primary)" sw={1.8} />
        <div style={{ fontSize: 13.5, lineHeight: 1.5, color: 'var(--primary)' }}>
          <b>도움이 필요하실 때.</b> 숙제 인증이 어려우시면 카드를 누른 뒤 '도움 요청'을 통해 선생님께 바로 전달됩니다.
        </div>
      </div>
    </>);

}

// ──────────────────────────────────────────────────────────────
// EXAMS
// ──────────────────────────────────────────────────────────────
function PortalExams({ onOpen }) {
  const today = 16;
  const eventDays = { 22: { col: 'var(--gold)' }, 27: { col: 'var(--accent)' } };
  const startBlank = 5; // May 1, 2026 is Friday
  const cells = [];
  for (let i = 0; i < startBlank; i++) cells.push({ blank: true });
  for (let d = 1; d <= 31; d++) cells.push({ d });
  const dows = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    <>
      <div className="portal-h">
        <h1>시험 일정</h1>
        <div className="sub">학교별 시험 일정과 학원 보충 안내</div>
      </div>

      <div className="pgrid pgrid-2">
        <div className="card cal-card">
          <div className="cal-head">
            <h3>2026년 5월</h3>
            <div className="row gap-8">
              <button className="btn btn-ghost btn-sm" style={{ width: 32, padding: 0, height: 32 }}><IconChevL size={14} /></button>
              <button className="btn btn-ghost btn-sm" style={{ width: 32, padding: 0, height: 32 }}><IconChevR size={14} /></button>
            </div>
          </div>
          <div className="cal-grid">
            {dows.map((d, i) => <div key={i} className="dow">{d}</div>)}
            {cells.map((c, i) => {
              if (c.blank) return <div key={i} className="cal-cell dim"></div>;
              const isToday = c.d === today;
              const ev = eventDays[c.d];
              return (
                <div key={i} className={`cal-cell ${isToday ? 'today' : ''}`} style={ev && !isToday ? { background: ev.col === 'var(--gold)' ? 'var(--gold-soft)' : 'var(--accent-soft)', color: ev.col, fontWeight: 600 } : {}}>
                  {c.d}
                  {ev && !isToday && <div className="dot" style={{ background: ev.col }}></div>}
                </div>);

            })}
          </div>
          <div className="row gap-16" style={{ marginTop: 16, fontSize: 12, color: 'var(--ink-2)', flexWrap: 'wrap' }}>
            <span className="row gap-8"><i style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)' }}></i>해솔중</span>
            <span className="row gap-8"><i style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--gold)' }}></i>바닷가초</span>
            <span className="row gap-8"><i style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)' }}></i>오늘</span>
          </div>
        </div>

        <div className="pgrid" style={{ gap: 16 }}>
          {EXAMS.map((e) =>
          <button key={e.id} className="card exam-card" onClick={() => onOpen('exam', e)} style={{ borderLeft: `3px solid ${e.tone === 'accent' ? 'var(--accent)' : 'var(--gold)'}` }}>
              <div className="top">
                <span className={`tag ${e.tone}`}>{e.school}</span>
                <span className="dleft num" style={{ color: e.tone === 'accent' ? 'var(--accent)' : 'var(--gold)' }}>D-{e.dleft}</span>
              </div>
              <h4>{e.name}</h4>
              <div className="who">{e.who} · {e.subject} · <span className="num">{e.date}</span></div>
              <div className="scope">{e.scope}</div>
              <div className="tip">💡 {e.tip}</div>
            </button>
          )}
        </div>
      </div>
    </>);

}

// ──────────────────────────────────────────────────────────────
// NOTICES
// ──────────────────────────────────────────────────────────────
function PortalNotices({ onOpen }) {
  const pinned = NOTICES.filter((n) => n.pinned);
  const rest = NOTICES.filter((n) => !n.pinned);
  return (
    <>
      <div className="portal-h">
        <h1>알림</h1>
        <div className="sub">학원 공지 · 학교별 시험 소식</div>
      </div>

      <h3 style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 600, margin: '0 0 12px', letterSpacing: '0.04em' }}>📌 고정된 알림</h3>
      <div className="pgrid pgrid-2">
        {pinned.map((n) =>
        <button key={n.id} className="card" onClick={() => onOpen('notice', n)} style={{ textAlign: 'left', cursor: 'pointer' }}>
            <div className="row gap-8" style={{ marginBottom: 10 }}>
              <span className={`tag ${n.tagKind}`}>{n.tag}</span>
              <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--ink-3)' }}>{n.when}</span>
            </div>
            <div style={{ fontFamily: 'Noto Serif KR, serif', fontSize: 17, fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 6 }}>{n.title}</div>
            <div style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.6 }}>{n.body}</div>
          </button>
        )}
      </div>

      <div className="spacer-24"></div>
      <h3 style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 600, margin: '0 0 4px', letterSpacing: '0.04em' }}>이전 알림</h3>
      <div className="card" style={{ padding: '4px 22px' }}>
        {rest.map((n) =>
        <div key={n.id} className="notice-row" onClick={() => onOpen('notice', n)}>
            <div className="nl">
              <div className="meta">
                <span className={`tag ${n.tagKind}`}>{n.tag}</span>
              </div>
              <div className="nh">{n.title}</div>
              <div className="nb">{n.body}</div>
            </div>
            <div className="when">{n.when}</div>
          </div>
        )}
      </div>
    </>);

}

// ──────────────────────────────────────────────────────────────
// MORE / SETTINGS
// ──────────────────────────────────────────────────────────────
function PortalMore({ academyName, onMessage }) {
  return (
    <>
      <div className="portal-h">
        <h1>더보기</h1>
        <div className="sub">계정·학원 정보·설정</div>
      </div>

      <div className="pgrid pgrid-2">
        <div className="card">
          <div className="row gap-16" style={{ marginBottom: 18 }}>
            <div className="brand-glyph serif" style={{ width: 56, height: 56, borderRadius: 16, fontSize: 22, boxShadow: 'var(--shadow-md)' }}>海</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'Noto Serif KR, serif', fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>{academyName}</div>
              <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 4 }}>강원도 양양군 손양면 해솔리 17-3</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>원장 김해솔 · 운영 11년차</div>
            </div>
          </div>
          <div className="row gap-8">
            <button className="btn btn-soft" style={{ flex: 1 }}><IconPhone size={16} />전화하기</button>
            <button className="btn btn-soft" style={{ flex: 1 }} onClick={onMessage}><IconChat size={16} />메시지</button>
          </div>
        </div>

        <div className="card">
          <h3 style={{ margin: '0 0 14px', fontSize: 15 }}>아이 관리</h3>
          {STUDENTS.map((s) =>
          <div key={s.id} className="lrow">
              <div className={`av ${s.color}`} style={{ width: 38, height: 38, borderRadius: 11, display: 'grid', placeItems: 'center', fontFamily: 'Noto Serif KR, serif', fontWeight: 700 }}>{s.name.slice(-1)}</div>
              <div className="lbl">
                <div className="t1">{s.full}</div>
                <div className="t2">{s.school} · {s.grade} · {s.cls}</div>
              </div>
              <IconChevR size={16} stroke="var(--ink-3)" sw={2} />
            </div>
          )}
          <button style={{ marginTop: 8, background: 'none', border: 0, color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', padding: '10px 0', fontSize: 14 }}>+ 자녀 추가하기</button>
        </div>
      </div>

      <div className="spacer-24"></div>

      <div className="pgrid pgrid-2">
        <div className="card">
          <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>학원 정보</h3>
          <div className="lrow"><div className="ic t"><IconLoc size={16} sw={1.8} /></div><div className="lbl"><div className="t1">오시는 길</div><div className="t2">해솔리 17-3 · 해솔초 정문 건너편</div></div><IconChevR size={16} stroke="var(--ink-3)" sw={2} /></div>
          <div className="lrow"><div className="ic"><IconClock size={16} sw={1.8} /></div><div className="lbl"><div className="t1">운영 시간</div><div className="t2">평일 14:00–22:00 · 토요일 09:00–13:00</div></div><IconChevR size={16} stroke="var(--ink-3)" sw={2} /></div>
          <div className="lrow"><div className="ic g"><IconCalendar size={16} sw={1.8} /></div><div className="lbl"><div className="t1">전체 시간표</div><div className="t2">초등·중등·고등 반별 시간 보기</div></div><IconChevR size={16} stroke="var(--ink-3)" sw={2} /></div>
          <div className="lrow"><div className="ic w"><IconCard size={16} sw={1.8} /></div><div className="lbl"><div className="t1">결제 내역</div><div className="t2">5월 수강료 · 결제완료 (5/2)</div></div><IconChevR size={16} stroke="var(--ink-3)" sw={2} /></div>
        </div>

        <div className="card">
          <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>설정</h3>
          <div className="lrow"><div className="ic"><IconBell size={16} sw={1.8} /></div><div className="lbl"><div className="t1">알림 설정</div><div className="t2">숙제·시험·공지 알림 관리</div></div><IconChevR size={16} stroke="var(--ink-3)" sw={2} /></div>
          <div className="lrow"><div className="ic t"><IconShield size={16} sw={1.8} /></div><div className="lbl"><div className="t1">개인정보 관리</div></div><IconChevR size={16} stroke="var(--ink-3)" sw={2} /></div>
          <div className="lrow"><div className="ic"><IconPaper size={16} sw={1.8} /></div><div className="lbl"><div className="t1">이용약관 · 정책</div></div><IconChevR size={16} stroke="var(--ink-3)" sw={2} /></div>
          <div className="lrow"><div className="ic"><IconGlobe size={16} sw={1.8} /></div><div className="lbl"><div className="t1">언어 / Language</div><div className="t2">한국어</div></div><IconChevR size={16} stroke="var(--ink-3)" sw={2} /></div>
        </div>
      </div>

      <div style={{ textAlign: 'center', fontSize: 11.5, color: 'var(--ink-3)', marginTop: 32 }}>
        v1.4.2 · {academyName} 학부모 포털
      </div>
    </>);

}

// ──────────────────────────────────────────────────────────────
// CHAT PANEL
// ──────────────────────────────────────────────────────────────
function ChatPanel({ onClose }) {
  const [draft, setDraft] = React.useState('');
  const [msgs, setMsgs] = React.useState(MESSAGES_INIT);
  const scrollRef = React.useRef(null);
  React.useEffect(() => {if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;}, [msgs]);

  function send() {
    if (!draft.trim()) return;
    setMsgs((m) => [...m, { side: 'out', text: draft.trim(), when: '방금' }]);
    setDraft('');
    setTimeout(() => {
      setMsgs((m) => [...m, { side: 'in', text: '네 어머님, 확인했습니다 😊', when: '방금' }]);
    }, 1200);
  }

  return (
    <>
      <div className="chat-back" onClick={onClose}></div>
      <aside className="chat-panel">
        <div className="chat-h">
          <div className="av av-b serif" style={{ fontWeight: 700 }}>李</div>
          <div style={{ flex: 1 }}>
            <div className="name">이수정 선생님</div>
            <div className="sub">● 응답중 · 평균 30분 내 답변</div>
          </div>
          <button className="x" onClick={onClose}><IconClose size={18} /></button>
        </div>
        <div className="chat-body" ref={scrollRef}>
          <div className="chat-date">2026년 5월 16일 (화)</div>
          {msgs.map((m, i) =>
          <div key={i} className={`bubble ${m.side}`}>
              {m.text}
              <div className="when">{m.when}</div>
            </div>
          )}
        </div>
        <div className="chat-form">
          <input
            placeholder="메시지 입력…"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {if (e.key === 'Enter') send();}} />
          
          <button className="send" onClick={send}><IconSend size={18} /></button>
        </div>
      </aside>
    </>);

}

// ──────────────────────────────────────────────────────────────
// DETAIL DIALOG (modal on desktop, sheet on mobile via CSS)
// ──────────────────────────────────────────────────────────────
function Dialog({ kind, item, onClose, onToast }) {
  if (!item) return null;
  return (
    <div className="dlg-back" onClick={onClose}>
      <div className="dlg" onClick={(e) => e.stopPropagation()}>
        <div className="dlg-grab"></div>
        <button className="dlg-close" onClick={onClose}><IconClose size={18} /></button>
        <div className="dlg-body">
          {kind === 'homework' && <HwDetail item={item} onClose={onClose} onToast={onToast} />}
          {kind === 'exam' && <ExamDetail item={item} onClose={onClose} />}
          {kind === 'notice' && <NoticeDetail item={item} onClose={onClose} />}
          {kind === 'student' && <StudentDetail item={item} onClose={onClose} onMessage={() => {onClose();onToast('메시지 화면을 열었어요');}} />}
        </div>
      </div>
    </div>);

}

function HwDetail({ item, onClose, onToast }) {
  const [done, setDone] = React.useState(item.status === '완료');
  return (
    <>
      <div className="row gap-8" style={{ marginBottom: 12 }}>
        <span className={`tag ${done ? 'good' : item.kind}`}>{done ? '완료' : item.status}</span>
        <span style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>{item.cls} · {item.student}</span>
      </div>
      <div className="serif" style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.3 }}>{item.title}</div>

      <div className="card" style={{ marginTop: 18, padding: 18 }}>
        <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginBottom: 4 }}>숙제 내용</div>
        <div style={{ fontSize: 15, lineHeight: 1.6 }}>{item.detail}</div>
      </div>

      <div className="card" style={{ marginTop: 10, padding: 18, display: 'flex', gap: 0 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>마감</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>{item.due}</div>
        </div>
        <div className="divider-y"></div>
        <div style={{ flex: 1, paddingLeft: 16 }}>
          <div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>진행률</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }} className="num">{Math.round((done ? 1 : item.progress) * 100)}%</div>
        </div>
      </div>

      <div className="row gap-8" style={{ marginTop: 18 }}>
        <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => {onToast('선생님께 도움 요청을 보냈어요');onClose();}}>도움 요청</button>
        <button className="btn btn-pri" style={{ flex: 1.4 }} onClick={() => {setDone(true);onToast('숙제 완료로 표시했어요');setTimeout(onClose, 600);}}>
          <IconCheck size={16} sw={2.4} />{done ? '완료됨' : '완료로 표시'}
        </button>
      </div>
    </>);

}

function ExamDetail({ item, onClose }) {
  return (
    <>
      <div className="row gap-8" style={{ marginBottom: 12 }}>
        <span className={`tag ${item.tone}`}>{item.school}</span>
        <span style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>{item.who} · {item.subject}</span>
      </div>
      <div className="serif" style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>{item.name}</div>

      <div className="card" style={{ marginTop: 18, padding: 22, textAlign: 'center' }}>
        <div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>시험까지</div>
        <div className="serif num" style={{ fontSize: 52, fontWeight: 700, color: item.tone === 'accent' ? 'var(--accent)' : 'var(--gold)', letterSpacing: '-0.04em', lineHeight: 1, margin: '6px 0' }}>D-{item.dleft}</div>
        <div style={{ fontSize: 13.5, color: 'var(--ink-2)' }} className="num">{item.date}</div>
      </div>

      <div className="card" style={{ marginTop: 10, padding: 18 }}>
        <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginBottom: 6 }}>시험 범위</div>
        <div style={{ fontSize: 14.5, lineHeight: 1.6 }}>{item.scope}</div>
      </div>

      <div className="card" style={{ marginTop: 10, padding: 18, background: 'var(--primary-soft)', borderColor: 'transparent' }}>
        <div style={{ fontSize: 12.5, color: 'var(--primary)', fontWeight: 700, marginBottom: 4 }}>학원 보충 안내</div>
        <div style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--ink)' }}>{item.tip}</div>
      </div>

      <button className="btn btn-pri btn-block" style={{ marginTop: 18 }} onClick={onClose}>
        <IconBell size={16} />시험 알림 받기
      </button>
    </>);

}

function NoticeDetail({ item, onClose }) {
  return (
    <>
      <div className="row gap-8" style={{ marginBottom: 12 }}>
        <span className={`tag ${item.tagKind}`}>{item.tag}</span>
        <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>{item.when} · 원장 김해솔</span>
      </div>
      <div className="serif" style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.3 }}>{item.title}</div>

      <div style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--ink)', marginTop: 20 }}>
        {item.body}
        <br /><br />
        궁금하신 점이 있으시면 메시지나 전화로 편하게 문의해 주세요.
        우리 아이들이 시험을 잘 준비할 수 있도록 학원과 가정이 함께 도와주시면 감사하겠습니다.
        <br /><br />
        — 해솔영어 드림
      </div>

      <div className="row gap-8" style={{ marginTop: 24 }}>
        <button className="btn btn-ghost" style={{ flex: 1 }} onClick={onClose}>닫기</button>
        <button className="btn btn-pri" style={{ flex: 1 }} onClick={onClose}>확인했습니다</button>
      </div>
    </>);

}

function StudentDetail({ item, onClose, onMessage }) {
  const studentHw = HOMEWORK.filter((h) => h.student === item.name);
  return (
    <>
      <div className="row gap-16">
        <div className={`av ${item.color}`} style={{ width: 60, height: 60, borderRadius: 18, fontSize: 22 }}>{item.name.slice(-1)}</div>
        <div>
          <div className="serif" style={{ fontSize: 22, fontWeight: 700 }}>{item.full}</div>
          <div style={{ fontSize: 13.5, color: 'var(--ink-2)', marginTop: 3 }}>{item.school} · {item.grade}</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 18, padding: 18 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>수강 반</div>
            <div style={{ fontSize: 15, fontWeight: 700, marginTop: 2 }}>{item.cls}</div>
          </div>
          <span className="tag good">출석 우수</span>
        </div>
        <div style={{ height: 1, background: 'var(--line)', margin: '14px 0' }}></div>
        <div className="row" style={{ gap: 24, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>이번 달 출석</div>
            <div className="num" style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{item.attend.v}<span style={{ fontSize: 13, color: 'var(--ink-3)' }}>/{item.attend.of}</span></div>
          </div>
          <div className="divider-y"></div>
          <div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>숙제 완료율</div>
            <div className="num" style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{item.hwRate}%</div>
          </div>
          <div className="divider-y"></div>
          <div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>최근 단어 시험</div>
            <div className="num" style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{item.words.v}<span style={{ fontSize: 13, color: 'var(--ink-3)' }}>/{item.words.of}</span></div>
          </div>
        </div>
      </div>

      <h3 style={{ margin: '20px 0 10px', fontSize: 14 }}>이번 주 숙제</h3>
      <div className="card" style={{ padding: '4px 18px' }}>
        {studentHw.map((h) =>
        <div key={h.id} className="lrow" style={{ padding: '13px 0' }}>
            <div className="lbl">
              <div className="t1 ellipsis">{h.title}</div>
              <div className="t2">마감 · {h.due}</div>
            </div>
            <span className={`tag ${h.kind}`}>{h.status}</span>
          </div>
        )}
      </div>

      <button className="btn btn-pri btn-block" style={{ marginTop: 18 }} onClick={onMessage}>
        <IconChat size={16} />{item.teacher}께 메시지
      </button>
    </>);

}

export {
  PortalHome,
  PortalHomework,
  PortalExams,
  PortalNotices,
  PortalMore,
  ChatPanel,
  Dialog,
};