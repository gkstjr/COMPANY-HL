/* 빌드 시 사전 렌더링용 — scripts/prerender.mjs에서 사용 */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import Layout from './components/Layout';
import AppRoutes from './AppRoutes';

export { seoData, getSeo } from './data/seo';

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <Layout>
          <AppRoutes />
        </Layout>
      </StaticRouter>
    </StrictMode>
  );
}
