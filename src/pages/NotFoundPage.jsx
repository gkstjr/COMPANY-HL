import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

function NotFoundPage() {
  return (
    <section className="on-dark" style={{ background: 'var(--ink)', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="wrap" style={{ paddingTop: 'var(--header-h)' }}>
        <p className="eyebrow">404</p>
        <h1 style={{ marginTop: 16, fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em' }}>
          페이지를 찾을 수 없습니다
        </h1>
        <p style={{ marginTop: 12, color: 'var(--on-dark-muted)' }}>주소가 바뀌었거나 삭제된 페이지입니다.</p>
        <Link to="/" className="btn btn-light" style={{ marginTop: 32 }}>홈으로 <FiArrowRight /></Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
