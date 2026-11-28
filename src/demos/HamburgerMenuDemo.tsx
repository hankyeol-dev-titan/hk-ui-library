import { useState } from 'react';
import { HamburgerMenu } from '../ui';

export default function HamburgerMenuDemo() {
  const [page, setPage] = useState('lectures');
  const items = [
    { id: 'lectures', label: '강의 일정' },
    { id: 'instructors', label: '강사 관리' },
    { id: 'revenue', label: '매출 현황' },
    { id: 'settings', label: '설정' },
  ].map((i) => ({ ...i, current: page === i.id, onSelect: () => setPage(i.id) }));
  const title = items.find((i) => i.current)?.label;

  return (
    <div className="demo-phone">
      <div className="demo-phone-bar">
        <HamburgerMenu items={items} position="absolute" />
        <strong>멘토폴리오</strong>
      </div>
      <div className="demo-phone-body">
        <h3>{title}</h3>
        <p>왼쪽 위 버튼으로 메뉴를 엽니다.</p>
      </div>
    </div>
  );
}
