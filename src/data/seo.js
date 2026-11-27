/*
  페이지별 검색 메타 — 클라이언트(Layout)와 빌드 시 사전 렌더링(prerender)에서 공통 사용
  ⚠️ 홈('/')의 title/description은 현재 검색 상위노출 중인 값 그대로 유지할 것
*/

export const SITE_URL = 'https://www.hanilgeo.co.kr';
export const SITE_NAME = '(주)한일지오이엔지';

const HOME_DESC = '철저한 지반 조사와 구조적 안정성 검토를 거쳐 실제 시공 시 발생할 수 있는 오차를 제로화하는 실무 중심의 맞춤형 설계를 수행합니다.';

export const seoData = {
  '/': { title: SITE_NAME, description: HOME_DESC },
  '/menu1': {
    title: '인사말',
    description: '2002년 지반분야 전문가들이 설립한 (주)한일지오이엔지. 도심지 지하굴착 설계, 굴토감리, 안전진단까지 지반 엔지니어링 전문기업입니다.',
  },
  '/menu1-3': {
    title: '조직도',
    description: '(주)한일지오이엔지 조직도 — 경영지원본부, 설계본부, 조사측량본부, 공사감리본부.',
  },
  '/menu1-4': {
    title: '찾아오시는 길',
    description: '서울특별시 성동구 성수이로 51, 4층 404호 (서울숲 한라시그마밸리 1차). 2호선 성수역 3번 출구 도보 10분. Tel 02-2057-6264',
  },
  '/menu2': {
    title: '지반·구조 설계',
    description: '흙막이 가시설 설계, 지반조사·현황측량, 3차원 지반 거동 해석과 계측 연계로 도심지 지하굴착의 리스크를 해결합니다.',
  },
  '/menu2-2': {
    title: '지하구조물 철거',
    description: '해체계획 수립과 철거심의 설계·협의부터 철거공사 현장 기술지원까지, 지하구조물 철거 원스톱 엔지니어링.',
  },
  '/menu2-3': {
    title: '감리·안전진단',
    description: '건진법에 의한 굴토감리, 철거공사 감리, 옹벽·흙막이 구조물 안전진단, IoT 자동화 계측으로 지하 공사의 안전을 지킵니다.',
  },
  '/menu3': {
    title: '사업실적',
    description: '2002년 설립 이후 584건 이상의 흙막이 설계, 지하안전평가, 굴토감리, 계측관리, 철거 설계 수행 실적.',
  },
  '/menu4': {
    title: '인재상',
    description: '전문성·책임감·협업·혁신 — (주)한일지오이엔지와 함께 성장할 지반 엔지니어를 찾습니다.',
  },
  '/menu4-2': {
    title: '채용프로세스',
    description: '(주)한일지오이엔지 채용 절차: 서류전형, 실무면접, 임원면접, 최종합격.',
  },
  '/menu5': {
    title: '온라인 문의',
    description: '지반·구조 설계, 지하구조물 철거, 감리·안전진단 관련 상담 문의. Tel 02-2057-6264',
  },
};

export const getSeo = (pathname) => {
  const seo = seoData[pathname];
  if (!seo) return { title: SITE_NAME, description: HOME_DESC, url: SITE_URL + pathname, noindex: true };
  return {
    title: pathname === '/' ? seo.title : `${seo.title} | ${SITE_NAME}`,
    description: seo.description,
    url: SITE_URL + (pathname === '/' ? '/' : pathname),
  };
};
