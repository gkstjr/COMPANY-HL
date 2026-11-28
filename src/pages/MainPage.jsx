/*
  MainPage — "지층(Strata)" 컨셉 메인
  1. Hero        현장 사진 슬라이드 + 핵심 메시지
  2. Stats       설립연도 / 수행실적 / 발주처 수 (사업실적 데이터에서 계산)
  3. About       회사 소개
  4. Business    사업분야 3개
  5. Projects    대표 프로젝트 + 최근 수행 실적
  6. Clients     협력사 로고
  7. CTA         채용 / 문의
*/

import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiPhone, FiMapPin } from 'react-icons/fi';
import { menuData } from '../data/menuData';
import { allProjects } from '../data/projects';
import './MainPage.css';

// 모바일(≤768px)은 -m 이미지(약 1/3 용량) 사용 — MainPage.css .hero-slide 참고
const SLIDES = [1, 3, 5, 4].map((n) => ({ pc: `/mainSlide${n}.webp`, mo: `/mainSlide${n}-m.webp` }));
const SLIDE_MS = 6000;

const CLIENT_LOGOS = [1, 2, 3, 4, 5, 6, 7];
const LOGO_SEQUENCE = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

const FOUNDED = 2002;
const clientCount = new Set(allProjects.map((p) => p.client.trim()).filter(Boolean)).size;
const recentProjects = [...allProjects].sort((a, b) => b.id - a.id).slice(0, 6);

const STATS = [
  { value: FOUNDED, label: '설립연도', suffix: '', plain: true },
  { value: new Date().getFullYear() - FOUNDED, label: '업력', suffix: '년' },
  { value: allProjects.length, label: '누적 수행 실적', suffix: '건+' },
  { value: clientCount, label: '함께한 발주처', suffix: '곳+' },
];

const BUSINESS = [
  {
    no: '01',
    image: '/main-business1.webp',
    desc: '지반의 거동을 예측하는 토질 역학과 구조물의 내구성을 보장하는 구조 설계의 조화를 통해, 까다로운 현장 조건에서도 흔들림 없는 건설의 기반을 완성합니다.',
    tags: ['흙막이 가시설', '토목설계', '지하안전평가'],
  },
  {
    no: '02',
    image: '/main-business2.webp',
    desc: '정밀한 구조 해석과 체계적인 해체 공법을 바탕으로, 지하구조물 철거 시 발생하는 지반의 미세한 변화까지 통제하여 인접 시설물의 안전을 보장합니다.',
    tags: ['해체계획', '구조안전성 검토', '철거 기술지원'],
  },
  {
    no: '03',
    image: '/main-business3.webp',
    desc: '철저한 감리 시스템과 정밀 안전진단 기술을 바탕으로, 보이지 않는 지반 속 위험까지 예측하여 가장 안전하고 신뢰할 수 있는 건설 환경을 제공합니다.',
    tags: ['굴토감리', '계측관리', '정밀안전진단'],
  },
];

const FEATURED = [
  { image: '/main-section2-1.webp', category: '지반·구조 설계', title: '양양 수리풍력단지 옹벽 구조물 변경설계' },
  { image: '/main-section2-2.webp', category: '지하구조물 철거', title: '목동 KT타워 지하층 해체공사' },
  { image: '/main-section2-3.webp', category: '감리·안전진단', title: '송도세브란스병원 정밀안전진단' },
];

/* 화면에 들어오면 0 → value 로 카운트업 */
function CountUp({ value, plain }) {
  const ref = useRef(null);
  const [n, setN] = useState(plain ? value : 0);

  useEffect(() => {
    if (plain) return;
    const el = ref.current;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [value, plain]);

  return <span ref={ref}>{plain ? n : n.toLocaleString()}</span>;
}

function MainPage() {
  const [slide, setSlide] = useState(0);
  const businessMenu = menuData.find((m) => m.title === '사업분야');

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [slide]); // 수동으로 넘겨도 타이머 리셋

  return (
    <div className="home">
      {/* 1. HERO */}
      <section className="hero on-dark" aria-label="메인 비주얼">
        <div className="hero-media" aria-hidden="true">
          {SLIDES.map((src, i) => (
            <div
              key={src.pc}
              className={`hero-slide ${i === slide ? 'is-active' : ''}`}
              style={{ '--img': `url(${src.pc})`, '--img-m': `url(${src.mo})` }}
            />
          ))}
        </div>

        <div className="wrap hero-content">
          <p className="eyebrow hero-in" style={{ '--d': '0.1s' }}>Since 2002<span className="hide-mo"> · Geotechnical Engineering</span></p>
          <h1 className="hero-title hero-in" style={{ '--d': '0.25s' }}>
            보이지 않는 땅속까지,<br />
            <em>정확하게</em> 설계합니다.
          </h1>
          <p className="hero-desc hero-in" style={{ '--d': '0.4s' }}>
            지반·구조 설계부터 지하구조물 철거, 감리·안전진단까지.<br className="br-pc" />
            현장을 가장 잘 아는 지반 엔지니어링 파트너, 한일지오이엔지입니다.
          </p>
          <div className="hero-actions hero-in" style={{ '--d': '0.55s' }}>
            <Link to="/menu2" className="btn btn-light">사업분야 보기 <FiArrowRight /></Link>
            <Link to="/menu3" className="btn btn-ghost">사업실적</Link>
          </div>
        </div>

        <div className="wrap hero-bottom">
          <div className="hero-pager">
            <span className="hero-count">
              <strong>{String(slide + 1).padStart(2, '0')}</strong> / {String(SLIDES.length).padStart(2, '0')}
            </span>
            <div className="hero-bars">
              {SLIDES.map((src, i) => (
                <button
                  key={src.pc}
                  type="button"
                  className={`hero-bar ${i === slide ? 'is-active' : ''}`}
                  onClick={() => setSlide(i)}
                  aria-label={`${i + 1}번 이미지 보기`}
                  aria-current={i === slide}
                >
                  <span style={{ animationDuration: `${SLIDE_MS}ms` }} />
                </button>
              ))}
            </div>
          </div>
          <span className="hero-scroll" aria-hidden="true">Scroll</span>
        </div>
        <div className="strata-line hero-strata" aria-hidden="true"><span /><span /><span /><span /></div>
      </section>

      {/* 2. STATS */}
      <section className="stats" aria-label="회사 주요 지표">
        <div className="wrap stats-grid">
          {STATS.map((s, i) => (
            <div key={s.label} className="stat" data-reveal style={{ '--delay': `${i * 0.08}s` }}>
              <p className="stat-value">
                <CountUp value={s.value} plain={s.plain} />
                {s.suffix && <small>{s.suffix}</small>}
              </p>
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT */}
      <section className="about">
        <div className="wrap about-grid">
          <div className="about-text" data-reveal>
            <p className="eyebrow">About us</p>
            <h2 className="home-title">
              설계부터 철거까지,<br />
              현장을 가장 잘 아는<br className="br-mo" /> 든든한 파트너
            </h2>
            <p className="about-desc">
              (주)한일지오이엔지는 단순한 도면 작성을 넘어, 철저한 지반 조사와 구조적 안정성 검토를
              거쳐 실제 시공 시 발생할 수 있는 오차를 제로화하는 실무 중심의 맞춤형 설계를 수행합니다.
            </p>
            <Link to="/menu1" className="text-link">인사말 보기 <FiArrowRight /></Link>
          </div>
          <div className="about-visual" data-reveal style={{ '--delay': '0.15s' }}>
            <img src="/mainSlide2.webp" alt="한일지오이엔지가 설계한 대형 옹벽 현장" loading="lazy" width="1920" height="1080" />
            <div className="about-badge">
              <strong>Deep Insight,</strong>
              <strong>Perfect Solution</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BUSINESS */}
      <section className="business on-dark">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Business</p>
              <h2 className="home-title">지하 공간의 모든 단계를<br className="br-mo" /> 책임집니다</h2>
            </div>
            <Link to="/menu2" className="text-link">사업분야 전체 보기 <FiArrowRight /></Link>
          </div>

          <div className="business-grid">
            {BUSINESS.map((b, i) => {
              const sub = businessMenu?.submenus[i];
              return (
                <Link
                  key={b.no}
                  to={sub?.link || '/menu2'}
                  className="biz-card"
                  data-reveal
                  style={{ '--delay': `${i * 0.12}s` }}
                >
                  <div className="biz-image">
                    <img src={b.image} alt="" loading="lazy" width="1920" height="1280" />
                  </div>
                  <div className="biz-body">
                    <span className="biz-no">{b.no}</span>
                    <h3 className="biz-title">{sub?.title}</h3>
                    <p className="biz-desc">{b.desc}</p>
                    <ul className="biz-tags">
                      {b.tags.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                    <span className="biz-more">자세히 보기 <FiArrowUpRight /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PROJECTS */}
      <section className="projects">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Projects</p>
              <h2 className="home-title">숫자로 증명하는<br className="br-mo" /> 현장 경험</h2>
            </div>
            <Link to="/menu3" className="text-link">사업실적 전체 보기 <FiArrowRight /></Link>
          </div>

          <div className="featured-grid">
            {FEATURED.map((p, i) => (
              <article key={p.title} className="featured" data-reveal style={{ '--delay': `${i * 0.12}s` }}>
                <div className="featured-image">
                  <img src={p.image} alt={p.title} loading="lazy" />
                </div>
                <p className="featured-cat">{p.category}</p>
                <h3 className="featured-title">{p.title}</h3>
              </article>
            ))}
          </div>

          <div className="recent" data-reveal>
            <div className="recent-head">
              <h3>최근 수행 실적</h3>
              <Link to="/menu3" className="recent-more">더보기 <FiArrowRight /></Link>
            </div>
            <ul className="recent-list">
              {recentProjects.map((p) => (
                <li key={p.id} className="recent-item">
                  <span className="recent-year">{p.year}</span>
                  <span className="recent-title">{p.title}</span>
                  <span className="recent-client">{p.client}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. CLIENTS */}
      <section className="clients" aria-label="주요 협력사">
        <div className="wrap clients-head" data-reveal>
          <p className="eyebrow">Clients</p>
          <p className="clients-desc">국내 주요 건설사·공공기관·교육기관과 함께하고 있습니다.</p>
        </div>
        {/* 무한 흐름: 그룹 하나(로고 7개 × 3회)가 초광폭 모니터보다 넓어야 빈 공간이 안 생김.
            같은 그룹을 2번 이어 붙이고 -50% 이동 후 처음으로 되돌림 */}
        <div className="marquee">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <ul key={dup} className="marquee-group" aria-hidden={dup === 1}>
                {LOGO_SEQUENCE.map((n, i) => (
                  <li
                    key={i}
                    className={[
                      'client-logo',
                      (dup || i >= CLIENT_LOGOS.length) && 'is-repeat',
                      i >= CLIENT_LOGOS.length && 'is-repeat-set', // 넓은 화면용 추가 반복분
                    ].filter(Boolean).join(' ')}
                  >
                    <img
                      src={`/partners${n}.webp`}
                      alt={dup || i >= CLIENT_LOGOS.length ? '' : `협력사 로고 ${n}`}
                      width="1920"
                      height="595"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="cta">
        <div className="wrap cta-grid">
          <div className="cta-card cta-recruit on-dark" data-reveal>
            <p className="eyebrow">Recruit</p>
            <h2 className="cta-title">전문성과 책임감으로<br />함께 성장할 인재를 찾습니다</h2>
            <p className="cta-desc">
              최상의 엔지니어링 기술자들이 모인 <span className="nowrap">(주)한일지오이엔지에서</span> 경력을 쌓아가고
              싶으시다면 지원해주시면 그에 보답하겠습니다.
            </p>
            <div className="cta-links">
              <Link to="/menu4" className="btn btn-light">인재상 <FiArrowRight /></Link>
              <Link to="/menu4-2" className="btn btn-ghost">채용프로세스</Link>
            </div>
          </div>
          <div className="cta-card cta-contact" data-reveal style={{ '--delay': '0.12s' }}>
            <p className="eyebrow">Contact</p>
            <h2 className="cta-title">프로젝트 상담이<br />필요하신가요?</h2>
            <ul className="cta-info">
              <li><FiPhone aria-hidden="true" /><a href="tel:02-2057-6264">02-2057-6264</a></li>
              <li><FiMapPin aria-hidden="true" /><span>서울 성동구 성수이로 51, 4층 404호</span></li>
            </ul>
            <Link to="/menu1-4" className="btn btn-dark">찾아오시는 길 <FiArrowRight /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MainPage;
