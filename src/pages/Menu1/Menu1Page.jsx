/* 회사소개 > 인사말 */

import SubLayout from '../../components/SubLayout';
import './Menu1Page.css';

function Menu1Page() {
  return (
    <SubLayout>
      <div className="greeting">
        <figure className="greeting-photo" data-reveal>
          <img src="/ceoImage.webp" alt="(주)한일지오이엔지 대표이사" width="1920" height="2194" />
        </figure>

        <div className="greeting-body" data-reveal style={{ '--delay': '0.12s' }}>
          <p className="greeting-quote">
            기술인으로서의 사명감으로,<br />
            <em>땅속의 문제</em>를 해결합니다.
          </p>

          <div className="prose">
            <p>안녕하십니까. 당사 홈페이지를 찾아주신 여러분 반갑습니다.</p>
            <p>
              (주)한일지오이엔지는 2002년 패기와 경륜을 가진 지반분야 전문가들이 모여
              토목설계 엔지니어링 분야 중심의 회사 설립을 시작으로, 도심지 지하굴착 분야의
              설계, 공사 시 굴토감리, 안전진단 업무에 이르기까지 꾸준히 사업영역을 확장하며
              지속적인 성장을 이뤄 왔습니다.
            </p>
            <p>
              사회의 발전에 따라 건설업계 선배들이 만들어 둔 건축물을 철거하는 업무가
              본격화됨에 따라, 지하 구조물 철거를 위한 최적화 설계 및 감리 업무의 특화를 위해
              철거 전문업체들의 요구사항과 현장 여건에 최적화한 공사 방법을 도입하고자
              각고의 노력을 다하고 있습니다.
            </p>
            <p>
              앞으로도 토목 관련 분야 및 지하구조물의 신규와 철거를 위한 지하 굴착
              공법들의 특징이 현장에 적절하게 도입될 수 있도록 함으로써, 사회적
              손실을 최소화할 수 있는 전문 엔지니어링 업체로서의 역할을 하고자 합니다.
            </p>
            <p>
              기술인으로서의 사명감을 갖고, 지하굴착 분야는 물론 지반과 관련된 문제들도
              축적된 경험과 문제 해결을 위한 열정으로 주어진 일에 최선을 다할 것을 약속드립니다.
            </p>
            <p>감사합니다.</p>
          </div>

          <p className="greeting-sign">
            <span>(주)한일지오이엔지 대표이사</span>
            <strong>한 정 훈</strong>
          </p>
        </div>
      </div>
    </SubLayout>
  );
}

export default Menu1Page;
