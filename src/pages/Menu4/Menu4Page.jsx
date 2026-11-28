/* 채용안내 > 인재상 */

import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import SubLayout from '../../components/SubLayout';
import './Menu4Page.css';

const TALENTS = [
  {
    en: 'Expertise',
    title: '전문성',
    items: [
      '기술적 전문성을 바탕으로 최상의 품질을 제공합니다.',
      '끊임없는 학습과 연구로 전문역량을 강화합니다.',
      '현장 경험과 이론을 융합하여 실용적 해결책을 제시합니다.',
    ],
  },
  {
    en: 'Responsibility',
    title: '책임감',
    items: [
      '프로젝트에 대한 책임감을 가지고 최선을 다합니다.',
      '안전을 최우선으로 하며 품질 기준을 준수합니다.',
      '고객과의 약속을 지키고 신뢰를 구축합니다.',
    ],
  },
  {
    en: 'Collaboration',
    title: '협업',
    items: [
      '팀워크를 통해 시너지를 창출합니다.',
      '열린 소통으로 문제를 함께 해결합니다.',
      '서로 존중하며 협력하는 조직문화를 만들어갑니다.',
    ],
  },
  {
    en: 'Innovation',
    title: '혁신',
    items: [
      '새로운 기술과 방법론에 도전합니다.',
      '창의적 사고로 효율성을 높입니다.',
      '변화를 두려워하지 않고 적극적으로 대응합니다.',
    ],
  },
];

function Menu4Page() {
  return (
    <SubLayout lead="(주)한일지오이엔지는 전문성과 책임감을 바탕으로 협업과 혁신을 통해 함께 성장하는 인재를 찾습니다.">
      <ul className="talent-grid">
        {TALENTS.map((t, i) => (
          <li key={t.title} className="talent-card" data-reveal style={{ '--delay': `${i * 0.08}s` }}>
            <div className="talent-head">
              <span className="talent-no">{String(i + 1).padStart(2, '0')}</span>
              <span className="talent-en">{t.en}</span>
            </div>
            <h2 className="talent-title">{t.title}</h2>
            <ul className="talent-items">
              {t.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </li>
        ))}
      </ul>

      <Link to="/menu4-2" className="next-banner" data-reveal>
        <span>
          <span className="next-label">Next</span>
          <strong>채용프로세스 확인하기</strong>
        </span>
        <FiArrowRight aria-hidden="true" />
      </Link>
    </SubLayout>
  );
}

export default Menu4Page;
