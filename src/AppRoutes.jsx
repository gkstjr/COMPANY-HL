/* 라우트 목록 — 클라이언트 앱과 빌드 시 사전 렌더링(prerender)에서 공통 사용 */

import { Routes, Route } from 'react-router-dom';
import MainPage from './pages/MainPage';
import Menu1Page from './pages/Menu1/Menu1Page';
import Menu1_3Page from './pages/Menu1/Menu1_3Page';
import Menu1_4Page from './pages/Menu1/Menu1_4Page';
import Menu2Page from './pages/Menu2/Menu2Page';
import Menu3Page from './pages/Menu3/Menu3Page';
import Menu4Page from './pages/Menu4/Menu4Page';
import Menu4_2Page from './pages/Menu4/Menu4_2Page';
import Menu5Page from './pages/Menu5/Menu5Page';
import NotFoundPage from './pages/NotFoundPage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/menu1" element={<Menu1Page />} />
      <Route path="/menu1-3" element={<Menu1_3Page />} />
      <Route path="/menu1-4" element={<Menu1_4Page />} />
      <Route path="/menu2" element={<Menu2Page index={0} />} />
      <Route path="/menu2-2" element={<Menu2Page key="2" index={1} />} />
      <Route path="/menu2-3" element={<Menu2Page key="3" index={2} />} />
      <Route path="/menu3" element={<Menu3Page />} />
      <Route path="/menu4" element={<Menu4Page />} />
      <Route path="/menu4-2" element={<Menu4_2Page />} />
      <Route path="/menu5" element={<Menu5Page />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
