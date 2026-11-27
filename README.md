# (주)한일지오이엔지 홈페이지

https://www.hanilgeo.co.kr — React + Vite, Vercel 배포 (`main` = 운영)

## 개발

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 클라이언트 빌드 + 페이지별 사전 렌더링(dist/*.html)
npm run lint
```

## 구조

```
src/
├─ AppRoutes.jsx          # 라우트 목록 (앱 + 사전 렌더링 공용)
├─ entry-server.jsx       # 빌드 시 사전 렌더링용 엔트리
├─ components/            # Header(메가메뉴), Footer, Layout, SubLayout(서브페이지 공통 틀)
├─ pages/                 # MainPage, Menu1~5 (회사소개/사업분야/사업실적/채용안내/고객지원)
├─ data/
│  ├─ menuData.js         # 메뉴 (헤더·탭·경로 표시)
│  ├─ seo.js              # 페이지별 title/description — 홈 값은 검색 노출 중이므로 유지
│  ├─ business.js         # 사업분야 3개 페이지 내용
│  └─ projects.js         # 사업실적 목록 (메인 통계/최근 실적도 여기서 계산)
└─ styles/variables.css   # 디자인 토큰 (로고 지층 4색)
scripts/prerender.mjs     # dist/index.html 템플릿으로 페이지별 HTML 생성
vercel.json               # /menuX → /menuX.html 연결, 그 외 SPA 폴백
```

## 자주 하는 작업

- **사업실적 추가**: `src/data/projects.js`에 `{ id, title, year, client }` 추가 → 메인 통계·최근 실적·사업실적 페이지에 자동 반영
- **페이지 추가**: `AppRoutes.jsx` 라우트 + `menuData.js` 메뉴 + `seo.js` 메타 + `vercel.json` rewrite + `public/sitemap.xml`
- **온라인 문의**: 전송 기능은 의도적으로 비활성화 (전화 문의 안내)
- **카카오맵**: 찾아오시는 길 페이지에서만 SDK 로드. 새 도메인은 카카오 개발자 콘솔에 등록 필요
