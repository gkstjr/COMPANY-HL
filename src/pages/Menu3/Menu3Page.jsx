/* 사업실적 — 분야/기간 필터 + 검색 + 페이지네이션 (PC 표, 모바일 카드) */

import { useState, useMemo, useRef } from 'react';
import { FiSearch, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import SubLayout from '../../components/SubLayout';
import { allProjects } from '../../data/projects';
import './Menu3Page.css';

// ponytail: 용역명 키워드로 분야 추정. 정확한 분류가 필요하면 projects.js에 category 필드 추가
const CATEGORIES = [
  { key: 'design', label: '설계', re: /설계|내역서|수량산출|VE/ },
  { key: 'demolition', label: '철거·해체', re: /철거|해체/ },
  { key: 'supervision', label: '감리·계측', re: /감리|계측/ },
  { key: 'survey', label: '조사·측량', re: /지반조사|측량|탐사|조사|시험/ },
  { key: 'safety', label: '안전진단·검토', re: /안전진단|안전점검|안정성|안전성|안전평가|지하안전|진단|점검|검토/ },
];

const PERIODS = [
  { key: 'all', label: '전체 기간', test: () => true },
  { key: '2021', label: '2021년 ~', test: (y) => y >= 2021 },
  { key: '2011', label: '2011 ~ 2020년', test: (y) => y >= 2011 && y <= 2020 },
  { key: '2002', label: '설립 ~ 2010년', test: (y) => y <= 2010 },
];

const PER_PAGE = 20;

const projects = [...allProjects]
  .sort((a, b) => b.year - a.year || b.id - a.id)
  .map((p) => ({ ...p, cats: CATEGORIES.filter((c) => c.re.test(p.title)) }));

const years = projects.map((p) => +p.year);
const clientCount = new Set(projects.map((p) => p.client.trim()).filter(Boolean)).size;

function Menu3Page() {
  const [category, setCategory] = useState('all');
  const [period, setPeriod] = useState('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const listRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const periodTest = PERIODS.find((p) => p.key === period).test;
    return projects.filter((p) =>
      (category === 'all' || p.cats.some((c) => c.key === category)) &&
      periodTest(+p.year) &&
      (!q || p.title.toLowerCase().includes(q) || p.client.toLowerCase().includes(q))
    );
  }, [category, period, query]);

  const countByCategory = useMemo(() => {
    const periodTest = PERIODS.find((p) => p.key === period).test;
    const inPeriod = projects.filter((p) => periodTest(+p.year));
    return Object.fromEntries([
      ['all', inPeriod.length],
      ...CATEGORIES.map((c) => [c.key, inPeriod.filter((p) => p.cats.includes(c)).length]),
    ]);
  }, [period]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // 필터가 바뀌면 1페이지로
  const update = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  const goPage = (n) => {
    setPage(n);
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // 현재 페이지 주변 최대 5개 번호
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pageNumbers = Array.from({ length: Math.min(5, totalPages) }, (_, i) => start + i);

  return (
    <SubLayout lead="2002년 설립 이후 수행한 지반·구조 설계, 철거, 감리·안전진단 실적입니다.">
      <dl className="pj-summary" data-reveal>
        <div><dt>누적 수행 실적</dt><dd>{projects.length.toLocaleString()}<small>건</small></dd></div>
        <div><dt>함께한 발주처</dt><dd>{clientCount}<small>곳</small></dd></div>
        <div><dt>수행 기간</dt><dd>{Math.min(...years)}<small> ~ </small>{Math.max(...years)}</dd></div>
      </dl>

      <div className="pj-filters" ref={listRef}>
        <div className="pj-chips" role="group" aria-label="분야">
          {[{ key: 'all', label: '전체' }, ...CATEGORIES].map((c) => (
            <button
              key={c.key}
              type="button"
              className={`pj-chip ${category === c.key ? 'is-active' : ''}`}
              aria-pressed={category === c.key}
              onClick={() => update(setCategory)(c.key)}
            >
              {c.label}
              <span className="pj-chip-count">{countByCategory[c.key]}</span>
            </button>
          ))}
        </div>

        <div className="pj-filter-row">
          <div className="pj-periods" role="group" aria-label="기간">
            {PERIODS.map((p) => (
              <button
                key={p.key}
                type="button"
                className={`pj-period ${period === p.key ? 'is-active' : ''}`}
                aria-pressed={period === p.key}
                onClick={() => update(setPeriod)(p.key)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <label className="pj-search">
            <FiSearch aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => update(setQuery)(e.target.value)}
              placeholder="용역명, 발주처 검색"
              aria-label="용역명 또는 발주처 검색"
            />
            {query && (
              <button type="button" onClick={() => update(setQuery)('')} aria-label="검색어 지우기">
                <FiX />
              </button>
            )}
          </label>
        </div>
      </div>

      <p className="pj-count" aria-live="polite">
        총 <strong>{filtered.length}</strong>건
        {filtered.length > 0 && <span> · {page} / {totalPages} 페이지</span>}
      </p>

      {current.length > 0 ? (
        <table className="pj-table">
          <thead>
            <tr>
              <th scope="col" className="c-year">연도</th>
              <th scope="col" className="c-title">용역명</th>
              <th scope="col" className="c-cat">분야</th>
              <th scope="col" className="c-client">발주처</th>
            </tr>
          </thead>
          <tbody>
            {current.map((p) => (
              <tr key={p.id}>
                <td className="c-year">{p.year}</td>
                <td className="c-title">{p.title}</td>
                <td className="c-cat">
                  {p.cats.map((c) => <span key={c.key} className={`pj-tag is-${c.key}`}>{c.label}</span>)}
                </td>
                <td className="c-client">{p.client || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="pj-empty">
          <p>조건에 맞는 실적이 없습니다.</p>
          <button type="button" className="text-link" onClick={() => { setCategory('all'); setPeriod('all'); setQuery(''); setPage(1); }}>
            필터 초기화
          </button>
        </div>
      )}

      {totalPages > 1 && (
        <nav className="pj-pager" aria-label="페이지">
          <button type="button" onClick={() => goPage(page - 1)} disabled={page === 1} aria-label="이전 페이지">
            <FiChevronLeft />
          </button>
          {pageNumbers.map((n) => (
            <button
              key={n}
              type="button"
              className={n === page ? 'is-active' : ''}
              aria-current={n === page ? 'page' : undefined}
              onClick={() => goPage(n)}
            >
              {n}
            </button>
          ))}
          <button type="button" onClick={() => goPage(page + 1)} disabled={page === totalPages} aria-label="다음 페이지">
            <FiChevronRight />
          </button>
        </nav>
      )}
    </SubLayout>
  );
}

export default Menu3Page;
