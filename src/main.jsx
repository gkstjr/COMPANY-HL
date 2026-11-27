import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { seoData } from './data/seo';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// 사전 렌더링된 페이지면 hydrate. 그 외(개발 서버, 404 등 index.html 폴백)는 새로 렌더
if (root.hasChildNodes() && location.pathname in seoData) {
  hydrateRoot(root, app);
} else {
  root.textContent = '';
  createRoot(root).render(app);
}
