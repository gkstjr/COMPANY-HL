/* 회사소개 > 조직도 (이미지 → HTML: 반응형 + 검색엔진이 읽을 수 있게) */

import SubLayout from '../../components/SubLayout';
import './Menu1_3Page.css';

const DIVISIONS = [
  { name: '경영지원본부', teams: ['인사총무팀', '재무회계팀'] },
  { name: '설계본부', teams: ['기초설계팀', '흙막이설계팀', '연약지반설계팀'] },
  { name: '조사측량본부', teams: ['조사계획팀', '측량 및 탐사팀', '안전진단팀'] },
  { name: '공사감리본부', teams: ['시공감리팀', '철거관리팀'] },
];

function Menu1_3Page() {
  return (
    <SubLayout lead="설계·조사·감리 전 분야의 전문 조직이 하나의 프로젝트를 처음부터 끝까지 함께합니다.">
      <div className="org" data-reveal>
        <div className="org-top">
          <div className="org-row">
            <span className="org-node is-ceo">대표이사</span>
            <span className="org-node is-side">기술연구소장</span>
          </div>
          <div className="org-row">
            <span className="org-node is-side is-audit">감사</span>
          </div>
          <span className="org-node is-vp">부사장</span>
        </div>

        <ul className="org-divisions">
          {DIVISIONS.map((d) => (
            <li key={d.name} className="org-division">
              <span className="org-node is-division">{d.name}</span>
              <ul className="org-teams">
                {d.teams.map((t) => <li key={t} className="org-team">{t}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </SubLayout>
  );
}

export default Menu1_3Page;
