/*
  Layout: Header + 페이지 + Footer
  - [data-reveal] 요소가 화면에 들어오면 .is-visible 부여 (스크롤 등장 애니메이션)
*/

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { getSeo } from '../data/seo';
import './Layout.css';

function Layout({ children }) {
  const { pathname } = useLocation();

  // 페이지 이동 시 title / description / canonical / og 갱신 (첫 진입은 사전 렌더링된 HTML에 이미 들어있음)
  useEffect(() => {
    const seo = getSeo(pathname);
    document.title = seo.title;
    const set = (sel, val) => document.querySelector(sel)?.setAttribute(sel.startsWith('link') ? 'href' : 'content', val);
    set('meta[name="description"]', seo.description);
    set('meta[property="og:title"]', seo.title);
    set('meta[property="og:description"]', seo.description);
    set('meta[property="og:url"]', seo.url);
    set('link[rel="canonical"]', seo.url);
    // 없는 페이지는 검색 색인 제외
    let robots = document.querySelector('meta[name="robots"]');
    if (seo.noindex && !robots) {
      robots = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' });
      document.head.appendChild(robots);
    } else if (!seo.noindex && robots) {
      robots.remove();
    }
  }, [pathname]);

  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div className="layout">
      <Header />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
