/* 
  ============================================
  Menu3Page (사업실적 페이지)
  ============================================
  - menu3: 사업실적 메인 페이지
  - Hero 배너 + 탭 메뉴 + 게시판 형태
*/

import { useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { menuData, getMenuHeroImage } from '../../data/menuData';
import { allProjects } from '../../data/projects';
import Breadcrumb from '../../components/Breadcrumb';
import '../MenuCommon.css';  // 공통 스타일
import './Menu3Page.css';  // 사업실적 전용 스타일

function Menu3Page() {
  // 사업실적 메뉴의 submenus 가져오기
  const portfolioMenu = menuData.find(menu => menu.title === '사업실적');
  const tabs = portfolioMenu ? portfolioMenu.submenus : [];
  
  // 현재 URL 경로 가져오기
  const location = useLocation();
  
  // Hero 이미지 가져오기
  const heroImage = getMenuHeroImage(location.pathname);

  // 상태 관리
  const [selectedPeriod, setSelectedPeriod] = useState('all'); // 'all', '2021-', '2011-2020', '1994-2010'
  
  // 선택된 기간 탭 텍스트
  const getPeriodText = () => {
    switch(selectedPeriod) {
      case 'all':
        return '전체';
      case '2021-':
        return '2021년부터~';
      case '2011-2020':
        return '2020년~2011년';
      case '1994-2010':
        return '2010년~설립일';
      default:
        return '';
    }
  };

  const [searchInput, setSearchInput] = useState(''); // 입력 중인 검색어
  const [searchQuery, setSearchQuery] = useState(''); // 실제 검색에 사용되는 검색어
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // 필터링된 데이터
  const filteredProjects = useMemo(() => {
    let filtered = [...allProjects];

    // 년도 필터
    if (selectedPeriod === '2021-') {
      filtered = filtered.filter(p => parseInt(p.year) >= 2021);
    } else if (selectedPeriod === '2011-2020') {
      filtered = filtered.filter(p => parseInt(p.year) >= 2011 && parseInt(p.year) <= 2020);
    } else if (selectedPeriod === '1994-2010') {
      filtered = filtered.filter(p => parseInt(p.year) >= 1994 && parseInt(p.year) <= 2010);
    }

    // 검색 필터
    if (searchQuery.trim()) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.client.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // 최신년도부터 정렬 (내림차순)
    filtered.sort((a, b) => {
      if (b.year !== a.year) {
        return parseInt(b.year) - parseInt(a.year);
      }
      return b.id - a.id;
    });

    return filtered;
  }, [selectedPeriod, searchQuery]);

  // 페이지네이션
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProjects = filteredProjects.slice(startIndex, endIndex);

  // 보여줄 페이지 범위 계산 (최대 10개)
  const getVisiblePages = () => {
    const maxVisible = 10;
    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    
    // 현재 페이지를 중심으로 앞뒤로 페이지 계산
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);
    
    // 끝에 도달했을 때 시작 페이지 조정
    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }
    
    return Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);
  };

  // 페이지 변경 시 스크롤 상단으로
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 검색어 입력 (실시간 검색 안 함)
  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

  // 검색 실행 (버튼 클릭 또는 Enter 키)
  const handleSearch = () => {
    setSearchQuery(searchInput);
    setCurrentPage(1);
  };

  // Enter 키로 검색
  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // 기간 변경 시 첫 페이지로
  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
    setCurrentPage(1);
  };

  return (
    <div className="menu-page">
      {/* Hero Section - 큰 배너 이미지 + 탭 메뉴 */}
      <section 
        className="menu-hero"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="menu-hero-overlay"></div>
        <div className="menu-hero-content">
      <h1>사업실적</h1>
        </div>
        
        {/* 탭 메뉴 (배너 안쪽 하단) */}
        <nav className="menu-tabs">
          {tabs.map((tab, index) => (
            <Link 
              key={index} 
              to={tab.link} 
              className={`tab-item ${location.pathname === tab.link ? 'active' : ''}`}
            >
              {tab.title}
            </Link>
          ))}
          
          {/* 기간 필터 탭 */}
          <div className="period-tabs-inline">
            <button 
              className={`tab-item period-tab-btn ${selectedPeriod === 'all' ? 'active' : ''}`}
              onClick={() => handlePeriodChange('all')}
            >
              전체
            </button>
            <button 
              className={`tab-item period-tab-btn ${selectedPeriod === '2021-' ? 'active' : ''}`}
              onClick={() => handlePeriodChange('2021-')}
            >
              2021년부터~
            </button>
            <button 
              className={`tab-item period-tab-btn ${selectedPeriod === '2011-2020' ? 'active' : ''}`}
              onClick={() => handlePeriodChange('2011-2020')}
            >
              2020년~2011년
            </button>
            <button 
              className={`tab-item period-tab-btn ${selectedPeriod === '1994-2010' ? 'active' : ''}`}
              onClick={() => handlePeriodChange('1994-2010')}
            >
              2010년~설립일
            </button>
          </div>
        </nav>
      </section>

      {/* 메인 콘텐츠 */}
      <section className="menu-content">
        <div className="container">
          <Breadcrumb additionalItem={getPeriodText()} />
          <h2 className="content-title">사업실적</h2>

          {/* 검색 및 정보 */}
          <div className="board-header">
            <div className="board-info">
              총 {filteredProjects.length}건 {currentPage}/{totalPages}page
            </div>
            <div className="board-search">
              <input
                type="text"
                placeholder="제목 검색"
                value={searchInput}
                onChange={handleSearchChange}
                onKeyPress={handleSearchKeyPress}
                className="search-input"
              />
              <button className="search-button" onClick={handleSearch}>검색</button>
            </div>
          </div>

          {/* 게시판 테이블 */}
          <div className="board-table-wrapper">
            <table className="board-table">
              <thead>
                <tr>
                  <th className="col-no">NO</th>
                  <th className="col-title">용역명</th>
                  <th className="col-year">수행연도</th>
                  <th className="col-client">발주처</th>
                </tr>
              </thead>
              <tbody>
                {currentProjects.length > 0 ? (
                  currentProjects.map((project, index) => (
                    <tr key={project.id}>
                      <td className="col-no">{filteredProjects.length - startIndex - index}</td>
                      <td className="col-title">{project.title}</td>
                      <td className="col-year">{project.year}</td>
                      <td className="col-client">{project.client}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="no-data">검색 결과가 없습니다.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* 페이지네이션 */}
          {totalPages > 0 && (
            <div className="pagination">
              <button
                className="pagination-btn"
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
              >
                «
              </button>
              {getVisiblePages().map((page) => (
                <button
                  key={page}
                  className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              ))}
              <button
                className="pagination-btn"
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
              >
                »
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Menu3Page;
