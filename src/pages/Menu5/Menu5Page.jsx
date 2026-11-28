/*
  고객지원 > 온라인 문의
  - 전송 기능은 의도적으로 비활성화 (보내기 → 전화 문의 안내)
*/

import { useState } from 'react';
import { FiPhone, FiMail, FiPrinter, FiMapPin } from 'react-icons/fi';
import SubLayout from '../../components/SubLayout';
import './Menu5Page.css';

const EMPTY = { name: '', company: '', email: '', phone: '', message: '' };

function Menu5Page() {
  const [form, setForm] = useState(EMPTY);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('준비중으로 전화 문의 부탁드립니다.');
  };

  return (
    <SubLayout lead={<>(주)한일지오이엔지를 찾아주셔서 감사합니다.<br />온라인으로 내용을 남겨 주시면 검토 후 빠르게 연락드리겠습니다.</>}>
      <div className="contact">
        <aside className="contact-info on-dark" data-reveal>
          <p className="eyebrow">Contact</p>
          <p className="contact-heading">전화 상담이<br />가장 빠릅니다</p>
          <a href="tel:02-2057-6264" className="contact-tel">
            <FiPhone aria-hidden="true" /> 02-2057-6264
          </a>
          <ul className="contact-list">
            <li><FiMail aria-hidden="true" /> <a href="mailto:hanilgeo@hanilgeo.com">hanilgeo@hanilgeo.com</a></li>
            <li><FiPrinter aria-hidden="true" /> Fax 02-568-3923</li>
            <li><FiMapPin aria-hidden="true" /> 서울특별시 성동구 성수이로 51, 4층 404호</li>
          </ul>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit} data-reveal style={{ '--delay': '0.1s' }}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="name">이름</label>
              <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="이름을 입력하세요" autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="company">기업명</label>
              <input id="company" name="company" value={form.company} onChange={handleChange} placeholder="기업명을 입력하세요" autoComplete="organization" />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="email">이메일</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="이메일을 입력하세요" autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="phone">연락처</label>
              <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="연락처를 입력하세요" autoComplete="tel" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="message">문의내용</label>
            <textarea id="message" name="message" rows="8" value={form.message} onChange={handleChange} placeholder="문의내용을 입력하세요" />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => setForm(EMPTY)}>취소</button>
            <button type="submit" className="btn btn-dark">보내기</button>
          </div>
        </form>
      </div>
    </SubLayout>
  );
}

export default Menu5Page;
