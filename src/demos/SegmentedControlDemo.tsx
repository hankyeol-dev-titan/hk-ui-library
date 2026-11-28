import { useState } from 'react';
import { SegmentedControl } from '../ui';

const options = [
  { value: 'day', label: '일' },
  { value: 'week', label: '주' },
  { value: 'month', label: '월' },
];

export default function SegmentedControlDemo() {
  const [v, setV] = useState('week');
  return (
    <div className="demo-stack demo-sm">
      <SegmentedControl label="기간" options={options} value={v} onChange={setV} />
      <p className="demo-note">지금 보는 단위: {options.find((o) => o.value === v)?.label}</p>
    </div>
  );
}
