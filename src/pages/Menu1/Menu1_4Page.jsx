/* 회사소개 > 찾아오시는 길 (카카오맵) */

import { useEffect, useRef, useState } from 'react';
import { FiMapPin, FiPhone, FiPrinter, FiMail, FiExternalLink } from 'react-icons/fi';
import SubLayout from '../../components/SubLayout';
import './Menu1_4Page.css';

const LAT = 37.540276;
const LNG = 127.0551;
const NAME = '한일지오이엔지';
const KAKAO_KEY = 'e7817a4907ae5206e06472391d42340a'; // JavaScript 키 (카카오 콘솔에서 도메인 제한)
const KAKAO_MAP_URL = `https://map.kakao.com/link/map/${NAME},${LAT},${LNG}`;
const KAKAO_ROUTE_URL = `https://map.kakao.com/link/to/${NAME},${LAT},${LNG}`;

function Menu1_4Page() {
  const mapRef = useRef(null);
  const [mapFailed, setMapFailed] = useState(false);

  useEffect(() => {
    const init = () => {
      const { maps } = window.kakao;
      const center = new maps.LatLng(LAT, LNG);
      const map = new maps.Map(mapRef.current, { center, level: 3 });
      map.setZoomable(false); // 페이지 스크롤 중 지도 확대 방지
      map.addControl(new maps.ZoomControl(), maps.ControlPosition.RIGHT);
      const marker = new maps.Marker({ position: center });
      marker.setMap(map);
      new maps.CustomOverlay({
        position: center,
        yAnchor: 2.4,
        content: '<div class="map-label">(주)한일지오이엔지</div>',
      }).setMap(map);
    };

    // SDK는 이 페이지에서만 필요하므로 여기서 지연 로드 (autoload=false → kakao.maps.load)
    let cancelled = false;
    const run = () => window.kakao.maps.load(() => !cancelled && init());
    const fail = () => !cancelled && setMapFailed(true);

    if (window.kakao?.maps) {
      run();
    } else {
      let script = document.getElementById('kakao-sdk');
      if (!script) {
        script = document.createElement('script');
        script.id = 'kakao-sdk';
        script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_KEY}&autoload=false`;
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener('load', run);
      script.addEventListener('error', fail);
    }
    // 도메인 미등록 등으로 5초 안에 지도가 안 그려지면 대체 화면
    const timeout = setTimeout(() => {
      if (!mapRef.current?.children.length) fail();
    }, 5000);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, []);

  return (
    <SubLayout>
      <div className="map-box" data-reveal>
        <div ref={mapRef} className="kakao-map" />
        {mapFailed && (
          <div className="map-fallback">
            <FiMapPin aria-hidden="true" />
            <p>지도를 불러오지 못했습니다.</p>
            <a href={KAKAO_MAP_URL} target="_blank" rel="noreferrer">카카오맵에서 보기</a>
          </div>
        )}
        <div className="map-actions">
          <a href={KAKAO_MAP_URL} target="_blank" rel="noreferrer" className="btn btn-dark">
            카카오맵 크게 보기 <FiExternalLink aria-hidden="true" />
          </a>
          <a href={KAKAO_ROUTE_URL} target="_blank" rel="noreferrer" className="btn btn-light map-route">
            길찾기 <FiExternalLink aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="location-grid">
        <section className="location-card" data-reveal>
          <h2 className="location-label"><FiMapPin aria-hidden="true" /> 주소</h2>
          <p className="location-main">서울특별시 성동구 성수이로 51, 4층 404호</p>
          <p className="location-sub">(04781) 성수2가 서울숲 한라시그마밸리 1차</p>
        </section>

        <section className="location-card" data-reveal style={{ '--delay': '0.08s' }}>
          <h2 className="location-label"><FiPhone aria-hidden="true" /> 연락처</h2>
          <ul className="location-contacts">
            <li><FiPhone aria-hidden="true" /> <a href="tel:02-2057-6264">02-2057-6264</a></li>
            <li><FiPrinter aria-hidden="true" /> 02-568-3923</li>
            <li><FiMail aria-hidden="true" /> <a href="mailto:hanilgeo@hanilgeo.com">hanilgeo@hanilgeo.com</a></li>
          </ul>
        </section>
      </div>

      <section className="transport" data-reveal>
        <h2 className="block-title">오시는 방법</h2>
        <dl className="transport-list">
          <div className="transport-item">
            <dt><span className="badge is-subway">지하철</span></dt>
            <dd>2호선 <strong>성수역 3번 출구</strong> (도보 10분)</dd>
          </div>
          <div className="transport-item">
            <dt><span className="badge is-bus">버스</span></dt>
            <dd>
              <p><span className="bus-type">지선</span> 성동13, 2224, 2413</p>
              <p><span className="bus-type">간선</span> 302, 241</p>
            </dd>
          </div>
          <div className="transport-item">
            <dt><span className="badge is-car">자가용</span></dt>
            <dd>
              <p><strong>성수대교 방면</strong> 성수대교 → 성수역 사거리에서 우회전 → 성수이로 51</p>
              <p><strong>청담대교 방면</strong> 청담대교 → 성수역 사거리에서 좌회전 → 성수이로 51</p>
            </dd>
          </div>
        </dl>
      </section>
    </SubLayout>
  );
}

export default Menu1_4Page;
