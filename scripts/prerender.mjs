/*
  빌드 후 각 페이지를 정적 HTML로 미리 렌더링 (네이버 등 JS 실행이 제한적인 검색엔진 대응)
  - dist/index.html(홈) + dist/<route>.html 생성, vercel.json 의 rewrites 로 /<route> 에 연결
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, seoData, getSeo } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// 대상 태그가 없으면 빌드 실패 (index.html 수정으로 SEO 태그가 조용히 빠지는 것 방지)
const replaceOnce = (html, pattern, value, label) => {
  const found = typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html);
  if (!found) throw new Error(`prerender: ${label} 태그를 찾을 수 없음`);
  return html.replace(pattern, value);
};

for (const route of Object.keys(seoData)) {
  const seo = getSeo(route);
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`, 'title');
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*/, `$1${esc(seo.description)}`, 'description');
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*/, `$1${esc(seo.title)}`, 'og:title');
  html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*/, `$1${esc(seo.description)}`, 'og:description');
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*/, `$1${seo.url}`, 'og:url');
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*/, `$1${seo.url}`, 'canonical');
  if (route === '/') {
    // 홈 첫 화면 이미지 우선 로드
    html = html.replace('<!--preload-->',
      '<link rel="preload" as="image" href="/mainSlide1.webp" media="(min-width: 769px)" fetchpriority="high">' +
      '<link rel="preload" as="image" href="/mainSlide1-m.webp" media="(max-width: 768px)" fetchpriority="high">');
  }
  const body = render(route);
  html = replaceOnce(html, '<div id="root"></div>', () => `<div id="root">${body}</div>`, 'root');

  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  fs.writeFileSync(path.join(dist, file), html);
  console.log(`prerendered ${route} → dist/${file}`);
}

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
