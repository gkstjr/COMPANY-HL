/*
  전역 메뉴 데이터 — Header, 서브페이지 탭/브레드크럼, SEO 메타에서 공통 사용
  - en: 서브페이지 상단 영문 라벨
*/

export const menuData = [
  {
    title: '회사소개',
    en: 'Company',
    link: '/menu1',
    heroImage: '/menuHero1.webp',
    submenus: [
      { title: '인사말', link: '/menu1' },
      { title: '조직도', link: '/menu1-3' },
      { title: '찾아오시는 길', link: '/menu1-4' },
    ],
  },
  {
    title: '사업분야',
    en: 'Business',
    link: '/menu2',
    heroImage: '/menuHero2.webp',
    submenus: [
      { title: '지반·구조 설계', link: '/menu2' },
      { title: '지하구조물 철거', link: '/menu2-2' },
      { title: '감리·안전진단', link: '/menu2-3' },
    ],
  },
  {
    title: '사업실적',
    en: 'Projects',
    link: '/menu3',
    heroImage: '/menuHero3.webp',
    submenus: [],
  },
  {
    title: '채용안내',
    en: 'Recruit',
    link: '/menu4',
    heroImage: '/menuHero4.webp',
    submenus: [
      { title: '인재상', link: '/menu4' },
      { title: '채용프로세스', link: '/menu4-2' },
    ],
  },
  {
    title: '고객지원',
    en: 'Contact',
    link: '/menu5',
    heroImage: '/menuHero5.webp',
    submenus: [
      { title: '온라인 문의', link: '/menu5' },
    ],
  },
];

// 경로 → { menu(상위 메뉴), page(현재 페이지 제목) }
export const findMenuByPath = (pathname) => {
  for (const menu of menuData) {
    const sub = menu.submenus.find((s) => s.link === pathname);
    if (sub) return { menu, page: sub.title };
    if (menu.link === pathname) return { menu, page: menu.title };
  }
  return null;
};
