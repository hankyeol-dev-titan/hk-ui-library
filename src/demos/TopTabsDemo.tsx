import { useState } from 'react';
import { TabPanel, TopTabs } from '../ui';

const items = [
  { id: 'all', label: '전체', count: 24 },
  { id: 'open', label: '진행 중', count: 6 },
  { id: 'done', label: '완료' },
];

export default function TopTabsDemo() {
  const [v, setV] = useState('all');
  return (
    <div className="demo-md">
      <TopTabs idBase="demo-top" label="강의 상태" items={items} value={v} onChange={setV} />
      <TabPanel idBase="demo-top" value={v}>
        <p className="demo-pad">{items.find((i) => i.id === v)?.label} 탭의 내용이에요.</p>
      </TabPanel>
    </div>
  );
}
