/* 사업분야 (3개 페이지 공용) — index로 businessData 선택 */

import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import SubLayout from '../../components/SubLayout';
import { businessData } from '../../data/business';
import './Menu2Page.css';

function Menu2Page({ index = 0 }) {
  const biz = businessData[index];
  const others = businessData.filter((_, i) => i !== index);

  return (
    <SubLayout lead={biz.lead}>
      <section className="block biz-intro">
        <div className="biz-intro-text prose" data-reveal>
          {biz.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
        </div>
        <div className="biz-photos">
          {biz.images.map((src, i) => (
            <figure key={src} className="biz-photo" data-reveal style={{ '--delay': `${i * 0.1}s` }}>
              <img src={src} alt={`${biz.title} 현장 사진 ${i + 1}`} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section className="block">
        <h2 className="block-title">사업영역</h2>
        <div className="scope-grid">
          {biz.scopes.map((s, i) => (
            <div key={s.title} className="scope-card" data-reveal style={{ '--delay': `${i * 0.1}s` }}>
              <h3 className="scope-title">
                <span className="scope-no">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h3>
              <ul className="scope-list">
                {s.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <h2 className="block-title">다른 사업분야</h2>
        <div className="other-biz">
          {others.map((o) => (
            <Link key={o.link} to={o.link} className="other-card">
              <span className="other-title">{o.title}</span>
              <span className="other-lead">{o.lead}</span>
              <FiArrowRight className="other-arrow" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </SubLayout>
  );
}

export default Menu2Page;
