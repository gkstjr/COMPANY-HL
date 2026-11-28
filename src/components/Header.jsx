/*
  Header
  - 페이지 상단(히어로 위)에서는 투명, 스크롤하면 짙은 배경으로 전환
  - 데스크톱: 메뉴 hover/focus 시 드롭다운
  - 1024px 이하: 햄버거 → 전체화면 메뉴(아코디언)
*/

import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiPhone } from 'react-icons/fi';
import { menuData } from '../data/menuData';
import './Header.css';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  // 메뉴 클릭 후 마우스가 메뉴 영역을 벗어날 때까지 메가메뉴 닫아두기
  const [isMegaSuppressed, setIsMegaSuppressed] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 페이지 이동 시 모바일 메뉴 닫기
  useEffect(() => {
    setIsMenuOpen(false);
    setOpenIndex(null);
  }, [pathname]);

  // 모바일 메뉴 열림: 배경 스크롤 잠금 + ESC로 닫기
  useEffect(() => {
    if (!isMenuOpen) return;
    document.body.classList.add('no-scroll');
    const onKey = (e) => e.key === 'Escape' && setIsMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [isMenuOpen]);

  const isSectionActive = (menu) =>
    pathname === menu.link || menu.submenus.some((s) => s.link === pathname);

  const handleLogoClick = (e) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className={`site-header ${isScrolled ? 'is-solid' : ''} ${isMenuOpen ? 'is-open' : ''} ${isMegaSuppressed ? 'is-suppressed' : ''}`}>
      <div className="site-header-inner">
        <Link to="/" className="brand" onClick={handleLogoClick} aria-label="한일지오이엔지 홈">
          <img src="/logoImage.webp" alt="" className="brand-mark" width="1239" height="720" />
          <img src="/logoText.webp" alt="한일지오이엔지" className="brand-text" width="1920" height="287" />
        </Link>

        <nav
          className="gnb"
          aria-label="주 메뉴"
          onMouseLeave={() => setIsMegaSuppressed(false)}
          onClick={(e) => {
            if (e.target.closest('a')) {
              setIsMegaSuppressed(true);
              e.target.closest('a').blur();
            }
          }}
        >
          <ul className="gnb-list">
            {menuData.map((menu) => (
              <li key={menu.title} className={`gnb-item ${isSectionActive(menu) ? 'is-active' : ''}`}>
                <Link to={menu.link} className="gnb-link">{menu.title}</Link>
                <ul className="gnb-sub">
                  {/* 하위메뉴가 없으면 메뉴 자신을 한 줄로 표시해 빈 열 방지 */}
                  {(menu.submenus.length ? menu.submenus : [menu]).map((sub) => (
                    <li key={sub.link}>
                      <NavLink to={sub.link} end>{sub.title}</NavLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>

        <a href="tel:02-2057-6264" className="header-call">
          <FiPhone aria-hidden="true" />
          <span>02-2057-6264</span>
        </a>

        <button
          type="button"
          className="burger"
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
        >
          <span /><span /><span />
        </button>
      </div>

      <div className="mega-panel" aria-hidden="true">
        <div className="mega-intro">
          <p className="mega-tagline">Deep Insight,<br />Perfect Solution</p>
          <p className="mega-desc">현장을 가장 잘 아는<br />지반 엔지니어링 파트너</p>
          <p className="mega-tel">02-2057-6264</p>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!isMenuOpen}>
        <ul className="mobile-list">
          {menuData.map((menu, i) => (
            <li key={menu.title} className="mobile-item">
              {menu.submenus.length > 0 ? (
                <>
                  <button
                    type="button"
                    className="mobile-head"
                    aria-expanded={openIndex === i}
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  >
                    {menu.title}
                    <span className="mobile-plus" aria-hidden="true" />
                  </button>
                  <ul className={`mobile-sub ${openIndex === i ? 'is-open' : ''}`}>
                    {menu.submenus.map((sub) => (
                      <li key={sub.link}>
                        <Link to={sub.link}>{sub.title}</Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link to={menu.link} className="mobile-head">{menu.title}</Link>
              )}
            </li>
          ))}
        </ul>
        <div className="mobile-contact">
          <a href="tel:02-2057-6264">Tel. 02-2057-6264</a>
          <a href="mailto:hanilgeo@hanilgeo.com">hanilgeo@hanilgeo.com</a>
        </div>
        <div className="strata-line" aria-hidden="true"><span /><span /><span /><span /></div>
      </div>
    </header>
  );
}

export default Header;
