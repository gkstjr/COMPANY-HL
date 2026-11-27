/*
  SubLayout — 모든 서브페이지 공통 틀
  - 상단 배너(영문 라벨 + 메뉴명 + 경로), 하위 탭(헤더 아래 고정), 페이지 제목
*/

import { Link, NavLink, useLocation } from 'react-router-dom';
import { findMenuByPath } from '../data/menuData';
import './SubLayout.css';

function SubLayout({ lead, children, wide = false }) {
  const { pathname } = useLocation();
  const found = findMenuByPath(pathname);
  if (!found) return children;
  const { menu, page } = found;

  return (
    <div className="sub">
      <section className="sub-hero on-dark" style={{ backgroundImage: `url(${menu.heroImage})` }}>
        <div className="wrap sub-hero-inner">
          <p className="eyebrow">{menu.en}</p>
          <p className="sub-hero-title">{menu.title}</p>
          <nav className="crumbs" aria-label="현재 위치">
            <Link to="/">HOME</Link>
            <span aria-hidden="true">/</span>
            <Link to={menu.link}>{menu.title}</Link>
            {page !== menu.title && (
              <>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{page}</span>
              </>
            )}
          </nav>
        </div>
        <div className="strata-line" aria-hidden="true"><span /><span /><span /><span /></div>
      </section>

      {menu.submenus.length > 1 && (
        <nav className="sub-tabs" aria-label={`${menu.title} 하위 메뉴`}>
          <div className="wrap sub-tabs-inner">
            {menu.submenus.map((s) => (
              <NavLink key={s.link} to={s.link} end className="sub-tab">{s.title}</NavLink>
            ))}
          </div>
        </nav>
      )}

      <div className={`wrap sub-body ${wide ? 'is-wide' : ''}`}>
        <header className="sub-head" data-reveal>
          <h1 className="sub-title">{page}</h1>
          {lead && <p className="sub-lead">{lead}</p>}
        </header>
        {children}
      </div>
    </div>
  );
}

export default SubLayout;
