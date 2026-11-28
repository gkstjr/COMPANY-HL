/* 채용안내 > 채용프로세스 */

import { FiFileText, FiUsers, FiAward, FiCheckCircle } from 'react-icons/fi';
import SubLayout from '../../components/SubLayout';
import './Menu4_2Page.css';

const STEPS = [
  { icon: <FiFileText aria-hidden="true" />, title: '서류전형', desc: '지원서 및 자기소개서 검토', duration: '1주 내외' },
  { icon: <FiUsers aria-hidden="true" />, title: '실무면접', desc: '직무 관련 전문성 및 실무 역량 평가', duration: '2주 내외' },
  { icon: <FiAward aria-hidden="true" />, title: '임원면접', desc: '인성 및 조직 적합도 평가', duration: '1주 내외' },
  { icon: <FiCheckCircle aria-hidden="true" />, title: '최종합격', desc: '처우 협의 및 입사일 확정', duration: '협의 후 결정' },
];

const NOTICES = [
  '전형 일정은 지원 현황에 따라 변경될 수 있습니다.',
  '각 전형 결과는 개별 통보해 드립니다.',
  '제출하신 서류는 반환되지 않으며, 채용 목적 외에는 사용하지 않습니다.',
  '허위 사실이 발견될 경우 합격이 취소될 수 있습니다.',
];

function Menu4_2Page() {
  return (
    <SubLayout lead={<>(주)한일지오이엔지의 채용 절차는 다음과 같습니다.<br />모든 단계는 지원자의 역량과 잠재력을 공정하게 평가합니다.</>}>
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className="step" data-reveal style={{ '--delay': `${i * 0.1}s` }}>
            <div className="step-marker">
              <span className="step-icon">{s.icon}</span>
            </div>
            <div className="step-body">
              <p className="step-no">Step {String(i + 1).padStart(2, '0')}</p>
              <h2 className="step-title">{s.title}</h2>
              <p className="step-desc">{s.desc}</p>
              <span className="step-duration">{s.duration}</span>
            </div>
          </li>
        ))}
      </ol>

      <section className="notice" data-reveal>
        <h2 className="block-title">안내사항</h2>
        <ul className="notice-list">
          {NOTICES.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </section>
    </SubLayout>
  );
}

export default Menu4_2Page;
