import { useState } from 'react';
import { TabBar, TabPanel } from '../ui';

const items = [
  { id: 'home', label: '홈', icon: 'home' },
  { id: 'schedule', label: '일정', icon: 'calendar' },
  { id: 'alerts', label: '알림', icon: 'bell', badge: 2 },
  { id: 'me', label: '내 정보', icon: 'user' },
] as const;

export default function TabBarDemo() {
  const [tab, setTab] = useState('home');

  return (
    <div className="demo-phone">
      <div className="demo-phone-bar"><strong>멘토폴리오</strong></div>
      <TabPanel idBase="demo-tabbar" value={tab}>
        <div className="demo-phone-body">
          <h3>{items.find((i) => i.id === tab)?.label}</h3>
          <p>아래 탭을 누르거나 좌우 방향키로 이동합니다.</p>
        </div>
      </TabPanel>
      <TabBar items={[...items]} value={tab} onChange={setTab} idBase="demo-tabbar" />
    </div>
  );
}
