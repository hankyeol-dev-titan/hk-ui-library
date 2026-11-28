import { useState } from 'react';
import { Highlight, SearchField } from '../ui';

const all = [
  { t: '접근성 입문', s: '프론트엔드' },
  { t: '디자인 시스템 실무', s: '디자인' },
  { t: '웹 성능 최적화', s: '프론트엔드' },
  { t: 'CSS 레이아웃 마스터', s: '프론트엔드' },
  { t: '서비스 기획 기초', s: '기획' },
];

export default function SearchFieldDemo() {
  const [q, setQ] = useState('');
  const hits = q.trim() ? all.filter((i) => i.t.includes(q.trim()) || i.s.includes(q.trim())) : all;

  return (
    <div className="demo-md">
      <SearchField value={q} onChange={setQ} placeholder="강의 검색" shortcut="/" controls="demo-results" />
      <ul className="demo-results" id="demo-results">
        {hits.length === 0 ? (
          <li className="empty">"{q}"에 대한 결과가 없습니다.</li>
        ) : (
          hits.map((i) => (
            <li key={i.t}>
              <span><Highlight text={i.t} term={q.trim()} /></span>
              <small>{i.s}</small>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
