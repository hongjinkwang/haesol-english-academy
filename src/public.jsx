
import React from "react";

import {
  IconBook,
  IconCalendar,
  IconCheck,
  IconClock,
  IconLoc,
  IconChat,
  IconPhone,
  IconStar,
  IconArrow,
  IconShield,
  IconUser,
  IconPaper,
} from "./icons.jsx";

const PROGRAMS = [
{ id: 'p1', tier: '초등 1–3학년', name: 'Reading Stars', desc: '동화와 노래로 자연스럽게 시작하는 영어. 듣기·말하기 중심의 즐거운 첫 영어 수업입니다.', size: '6명 정원', when: '주 2–3회 · 60분', tone: 'good' },
{ id: 'p2', tier: '초등 4–6학년', name: '회화·문법 코스', desc: '바닷가초·해솔초 교과 진도에 맞춰 회화 자신감과 기초 문법을 균형 있게 다집니다.', size: '8명 정원', when: '주 3회 · 70분', tone: 'primary' },
{ id: 'p3', tier: '중등 1–3학년', name: '내신 심화반', desc: '해솔중 시험 범위 완벽 분석. 단어·문법·서술형까지 학교별 맞춤 대비 수업입니다.', size: '8명 정원', when: '주 3회 · 90분', tone: 'accent' },
{ id: 'p4', tier: '고등 1–3학년', name: '수능·내신 통합', desc: '독해·어법·구문 분석부터 학교 수행평가까지. 자기 주도 학습 코칭을 함께 진행합니다.', size: '6명 정원', when: '주 3회 · 110분', tone: 'gold' }];


const NOTICES_PUB = [
{ id: 'pn1', tag: '학원', tagKind: '', title: '5월 시간표 변경 안내 (스승의 날)', body: '5월 15일(목) 스승의 날은 정상 수업합니다. 단, 셔틀 운행 시간이 10분씩 늦춰집니다.', when: '오늘 오전' },
{ id: 'pn2', tag: '해솔중', tagKind: 'accent', title: '중간고사 대비 보충 수업 시작', body: '5월 20일(화)부터 중2 심화반은 매일 30분 추가 보충이 진행됩니다.', when: '어제' },
{ id: 'pn3', tag: '바닷가초', tagKind: 'gold', title: '단원평가 일정 변경 안내', body: '5/20 → 5/22로 변경되었습니다. 학원에서 모의평가지를 받아가실 수 있습니다.', when: '5/12' }];


const TESTIMONIALS = [
{ q: '아이가 학원 가는 시간을 손꼽아 기다려요. 선생님들이 우리 동네 학교 시험을 손바닥처럼 알고 계셔서 부모로서도 안심이 됩니다.', name: '김지영 어머님', sub: '해솔중 2학년 학부모', av: '김', col: 'av-b' },
{ q: '큰 학원처럼 화려하진 않아도, 우리 아이를 진짜로 들여다봐주신다는 게 느껴져요. 숙제 인증 앱도 깔끔해서 보기 편하고요.', name: '이재훈 아버님', sub: '바닷가초 5학년 학부모', av: '이', col: 'av-a' },
{ q: '시험 끝나면 선생님이 직접 분석표를 보내주십니다. 부족한 부분을 어떻게 보완할지까지 상의해주셔서 든든해요.', name: '박수민 어머님', sub: '해솔고 1학년 학부모', av: '박', col: 'av-g' }];


const SUPPORT_ITEMS = [
{ ic: 'paper', t: '학교별 시험 범위 분석', b: '해솔중·바닷가초·해솔고 시험지 데이터베이스 11년치를 바탕으로 출제 경향에 맞는 학습 자료를 직접 제작합니다.' },
{ ic: 'cal', t: '시험 기간 보충 수업', b: '시험 2주 전부터 매일 30분 추가 수업을 무료로 진행합니다. 결석한 아이는 개별 보충까지 책임집니다.' },
{ ic: 'chat', t: '실시간 진도 공유', b: '오늘 무엇을 배웠는지, 단어 시험은 몇 점인지, 학부모 앱으로 매일 알림이 갑니다.' },
{ ic: 'shield', t: '안전한 등하원', b: '셔틀버스 직접 운영. 학원 도착·하원 시 자동으로 학부모님께 알림이 발송됩니다.' }];


const LOCAL_SCHOOLS = [
{ code: '해', name: '해솔중학교', info: '재원생 38명 · 협력 11년차', col: 'av-a' },
{ code: '바', name: '바닷가초등학교', info: '재원생 41명 · 셔틀 운행', col: 'av-y' },
{ code: '해', name: '해솔초등학교', info: '재원생 22명 · 정문 건너편', col: 'av-b' },
{ code: '해', name: '해솔고등학교', info: '재원생 23명 · 야간반 운영', col: 'av-g' }];


const swatchFor = (tone) => {
  if (tone === 'primary') return { bg: 'var(--primary-soft)', fg: 'var(--primary)' };
  if (tone === 'accent') return { bg: 'var(--accent-soft)', fg: 'var(--accent)' };
  if (tone === 'gold') return { bg: 'var(--gold-soft)', fg: 'var(--gold)' };
  return { bg: 'var(--good-soft)', fg: 'var(--good)' };
};

function Hero({ academyName, onEnterPortal, onScrollTo }) {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="hero-eyebrow"><IconLoc size={14} sw={2} />후포면 · 작은 동네 영어학원</span>
            <h1>
              바다와 함께 자라는<br />
              우리 아이의 <span className="em serif">영어</span>
            </h1>
            <p className="lead">
              {academyName}은 양양 해솔리에서 11년째 함께해온 동네 영어 교실입니다.
              해솔중·바닷가초의 시험과 아이 한 명 한 명의 속도를 모두 아는,
              담임 한 명이 끝까지 책임지는 작은 학원입니다.
            </p>
            <div className="hero-cta">
              <button className="btn btn-pri btn-lg" onClick={() => onScrollTo('programs')}>수업 알아보기 <IconArrow size={16} sw={2.2} /></button>
              <button className="btn btn-ghost btn-lg" onClick={onEnterPortal}><IconUser size={16} />학부모 포털 로그인</button>
            </div>
            <div className="hero-meta">
              <div><span className="k num">11<span style={{ fontSize: 14, marginLeft: 2 }}>년</span></span><span className="l">동네에서 운영</span></div>
              <div><span className="k num">124<span style={{ fontSize: 14, marginLeft: 2 }}>명</span></span><span className="l">재원생 (2026년 5월)</span></div>
              <div><span className="k num">4.9<span style={{ fontSize: 14, marginLeft: 2, color: 'var(--ink-3)' }}>/5</span></span><span className="l">학부모 만족도</span></div>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div className="hero-art">
              <div className="photo-label">// PHOTO · academy front / coastal view</div>
              <div className="place">
                <div className="pn serif">해솔영어학원</div>
                <div className="pa">강원도 양양군 손양면 해솔리 17-3</div>
              </div>
            </div>
            <div className="hero-stat">
              <div className="ic"><IconCheck size={20} sw={2.4} /></div>
              <div>
                <div className="t">오늘 출석</div>
                <div className="v num">38 <span style={{ color: 'var(--ink-3)', fontSize: 13, fontWeight: 500 }}>/ 40</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

function About({ academyName }) {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-art">
            <div className="photo-label">// PHOTO · 원장 김해솔 + 교실</div>
          </div>
          <div>
            <div className="section-eyebrow">학원 소개</div>
            <h2 className="section-h">큰 학원의 시스템,<br />동네 학원의 마음.</h2>
            <div className="about-body">
              <p>
                해솔영어학원은 2015년 양양 해솔리 작은 상가 2층에서 시작했습니다.
                바다와 가까운 이 동네 아이들이, 도시 학원에 가지 않아도
                자기 속도로 영어를 배울 수 있기를 바라는 마음으로요.
              </p>
              <p>
                11년이 지난 지금도 정원은 반당 6–8명입니다. 한 반에 한 명의 담임 선생님이
                아이의 단어 한 글자, 시험 한 문항까지 함께 보며, 학교 시험 범위와
                아이의 학습 속도를 모두 알고 가르칩니다.
              </p>
              <p>
                작은 학원이 할 수 있는 가장 중요한 일은, 아이 한 명을 끝까지 포기하지 않는 것이라 믿습니다.
              </p>
            </div>
            <div className="about-signature">
              <div className="a serif">海</div>
              <div>
                <div className="n">김해솔 원장</div>
                <div className="r">前 강릉 대형 어학원 강사 · 운영 11년차</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

function Programs({ onScrollTo }) {
  return (
    <section className="section section--bg" id="programs">
      <div className="container">
        <div className="section-head">
          <div className="section-eyebrow">프로그램</div>
          <h2 className="section-h">학년에 꼭 맞는 수업,<br />학교 시험에 꼭 맞는 자료.</h2>
          <p className="section-sub">초등 회화부터 고등 수능까지. 모든 반은 정원 8명 이하, 한 명의 담임이 끝까지 책임집니다.</p>
        </div>
        <div className="programs-grid">
          {PROGRAMS.map((p) => {
            const sw = swatchFor(p.tone);
            return (
              <div key={p.id} className="program">
                <div className="swatch" style={{ background: sw.bg, color: sw.fg }}><IconBook size={22} sw={1.8} /></div>
                <div className="gp">{p.tier}</div>
                <h3>{p.name}</h3>
                <p className="desc">{p.desc}</p>
                <div className="row">
                  <span><IconUser size={13} sw={2} /> {p.size}</span>
                  <span style={{ marginLeft: 'auto' }}><IconClock size={13} sw={2} /> {p.when}</span>
                </div>
              </div>);

          })}
        </div>
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <button className="btn btn-ghost" onClick={() => onScrollTo('contact')}>전체 시간표 · 수강 문의 <IconArrow size={14} sw={2.2} /></button>
        </div>
      </div>
    </section>);

}

function SchoolSupport() {
  return (
    <section className="section" id="support">
      <div className="container">
        <div className="section-head">
          <div className="section-eyebrow">학교별 시험 지원</div>
          <h2 className="section-h">우리 동네 학교 시험은,<br />우리 학원이 가장 잘 압니다.</h2>
          <p className="section-sub">11년치 시험지 데이터베이스로 해솔중·바닷가초·해솔초·해솔고 출제 경향까지 맞춤 대비합니다.</p>
        </div>

        <div className="support-grid">
          <div className="support-list">
            {SUPPORT_ITEMS.map((s, i) =>
            <div key={i} className="li">
                <div className="ic">
                  {s.ic === 'paper' && <IconPaper size={18} sw={1.8} />}
                  {s.ic === 'cal' && <IconCalendar size={18} sw={1.8} />}
                  {s.ic === 'chat' && <IconChat size={18} sw={1.8} />}
                  {s.ic === 'shield' && <IconShield size={18} sw={1.8} />}
                </div>
                <div>
                  <div className="t">{s.t}</div>
                  <div className="b">{s.b}</div>
                </div>
              </div>
            )}
          </div>

          <div className="card schools-card">
            <h3>협력 학교</h3>
            {LOCAL_SCHOOLS.map((s, i) =>
            <div key={i} className="school-row">
                <div className={`badge ${s.col}`}>{s.code}</div>
                <div>
                  <div className="name">{s.name}</div>
                  <div className="info">{s.info}</div>
                </div>
                <span className="tag neutral pill">활성</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}

function Trust() {
  return (
    <section className="section section--bg" id="trust">
      <div className="container">
        <div className="section-head center">
          <div className="section-eyebrow">학부모 후기</div>
          <h2 className="section-h">11년 동안 들어온<br />가장 따뜻한 말들.</h2>
        </div>
        <div className="testi-grid">
          {TESTIMONIALS.map((t, i) =>
          <div key={i} className="card testi">
              <div className="quote-mark">"</div>
              <div className="q">{t.q}</div>
              <div className="author">
                <div className={`av ${t.col}`}>{t.av}</div>
                <div>
                  <div className="name">{t.name}</div>
                  <div className="sub">{t.sub}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

function NoticesPreview({ onEnterPortal }) {
  return (
    <section className="section" id="notices">
      <div className="container">
        <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: 'none', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 540 }}>
            <div className="section-eyebrow">최근 알림</div>
            <h2 className="section-h">학원 소식과<br />학교별 시험 안내.</h2>
          </div>
          <button className="btn btn-soft" onClick={onEnterPortal}>모든 알림 보기 <IconArrow size={14} sw={2.2} /></button>
        </div>
        <div className="notices-grid">
          {NOTICES_PUB.map((n) =>
          <button key={n.id} className="notice-card" onClick={onEnterPortal}>
              <div className="head">
                <span className={`tag ${n.tagKind}`}>{n.tag}</span>
                <span className="when">{n.when}</span>
              </div>
              <div className="t">{n.title}</div>
              <div className="b">{n.body}</div>
            </button>
          )}
        </div>
      </div>
    </section>);

}

function Contact({ onEnterPortal }) {
  return (
    <section className="section section--bg" id="contact">
      <div className="container">
        <div className="section-head">
          <div className="section-eyebrow">문의 · 등록</div>
          <h2 className="section-h">언제든 편하게 연락 주세요.</h2>
          <p className="section-sub">상담은 부모님 시간에 맞춰 진행합니다. 카카오톡이 가장 빠릅니다.</p>
        </div>
        <div className="contact-grid">
          <div className="card contact-info">
            <div className="lrow">
              <div className="ic"><IconLoc size={18} sw={1.8} /></div>
              <div>
                <div className="l">주소</div>
                <div className="v">강원도 양양군 손양면 해솔리 17-3 2층</div>
                <div className="sub">해솔초 정문 건너편 · 양양터미널에서 차로 6분</div>
              </div>
            </div>
            <div className="lrow">
              <div className="ic"><IconPhone size={18} sw={1.8} /></div>
              <div>
                <div className="l">전화</div>
                <div className="v num">033-672-4017</div>
                <div className="sub">원장 직통 010-4017-2841</div>
              </div>
            </div>
            <div className="lrow">
              <div className="ic"><IconClock size={18} sw={1.8} /></div>
              <div>
                <div className="l">운영 시간</div>
                <div className="v">평일 14:00 – 22:00 · 토요일 09:00 – 13:00</div>
                <div className="sub">상담 시간: 평일 10:00 – 14:00 (예약제)</div>
              </div>
            </div>
            <div className="lrow">
              <div className="ic"><IconCalendar size={18} sw={1.8} /></div>
              <div>
                <div className="l">반 편성</div>
                <div className="v">매월 첫째 주 신규 등록 · 결원 시 수시 모집</div>
                <div className="sub">레벨테스트 후 반 배정 (소요 30분)</div>
              </div>
            </div>
          </div>

          <div className="contact-cta">
            <div>
              <h3>카카오톡으로<br />가장 빠르게 상담받으세요</h3>
              <p>아이의 학년, 다니는 학교만 알려주시면<br />반 추천부터 상담 예약까지 도와드립니다.</p>
            </div>
            <div className="ctas">
              <button className="btn btn-kakao btn-lg">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.75 1.73 5.16 4.38 6.58L5.5 21l3.83-2.27c.86.18 1.75.27 2.67.27 5.52 0 10-3.58 10-8s-4.48-8-10-8z" /></svg>
                카카오톡 상담
              </button>
              <button className="btn btn-lg secondary" onClick={onEnterPortal}>
                <IconUser size={16} />학부모 포털
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

function Footer({ academyName }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand">
              <div className="brand-glyph serif">海</div>
              <div>
                <div className="brand-name">{academyName}</div>
                <div className="brand-tag">SINCE 2015 · YANGYANG</div>
              </div>
            </div>
            <p className="footer-brand-desc">
              양양 해솔리에서 11년째 운영 중인 작은 영어 학원입니다.
              해솔중·바닷가초 시험과 아이 한 명의 속도를 모두 아는, 동네 담임 선생님이 되겠습니다.
            </p>
          </div>
          <div>
            <h4>학원</h4>
            <ul>
              <li><a href="#about">소개</a></li>
              <li><a href="#programs">프로그램</a></li>
              <li><a href="#support">시험 지원</a></li>
              <li><a href="#trust">학부모 후기</a></li>
            </ul>
          </div>
          <div>
            <h4>안내</h4>
            <ul>
              <li><a href="#notices">알림</a></li>
              <li><a href="#contact">문의 · 등록</a></li>
              <li>이용약관</li>
              <li>개인정보처리방침</li>
            </ul>
          </div>
          <div>
            <h4>연락처</h4>
            <ul>
              <li>033-672-4017</li>
              <li>해솔리 17-3, 양양</li>
              <li>평일 14:00 – 22:00</li>
              <li>카카오톡 @haesol_eng</li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <div>© 2026 {academyName}. All rights reserved.</div>
          <div>등록번호 924-91-00417 · 원장 김해솔</div>
        </div>
      </div>
    </footer>);

}

function PublicLanding({ academyName, onEnterPortal, onScrollTo }) {
  return (
    <>
      <Hero academyName={academyName} onEnterPortal={onEnterPortal} onScrollTo={onScrollTo} />
      <About academyName={academyName} />
      <Programs onScrollTo={onScrollTo} />
      <SchoolSupport />
      <Trust />
      <NoticesPreview onEnterPortal={onEnterPortal} />
      <Contact onEnterPortal={onEnterPortal} />
      <Footer academyName={academyName} />
    </>);

}

export { PublicLanding };