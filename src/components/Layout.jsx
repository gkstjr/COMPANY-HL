/*
  Layout: Header + 페이지 + Footer
  - [data-reveal] 요소가 화면에 들어오면 .is-visible 부여 (스크롤 등장 애니메이션)
*/

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import './Layout.css';

function Layout({ children }) {
  const { pathname } = useLocation();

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
