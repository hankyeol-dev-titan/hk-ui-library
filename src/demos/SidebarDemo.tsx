import { useState } from 'react';
import { Sidebar } from '../ui';

const items = [
  { id: 'home', label: '대시보드', icon: 'home' },
  { id: 'lectures', label: '강의', icon: 'calendar' },
  { id: 'instructors', label: '강사', icon: 'user' },
  { id: 'alerts', label: '알림', icon: 'bell' },
] as const;

export default function SidebarDemo() {
  const [current, setCurrent] = useState('lectures');

  return (
    <div className="demo-shell">
      <Sidebar items={[...items]} current={current} onSelect={setCurrent} />
      <div className="content">
        <h3>{items.find((i) => i.id === current)?.label}</h3>
        <p>아래쪽 버튼으로 사이드바를 접을 수 있습니다.</p>
        <div className="ph"><i /><i /><i /></div>
      </div>
    </div>
  );
}
