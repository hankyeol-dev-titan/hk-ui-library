import { useState } from 'react';
import { StairsMenu } from '../ui';

const options = [
  { value: 'new', label: '최신순' },
  { value: 'pop', label: '인기순' },
  { value: 'price', label: '가격 낮은순' },
];

export default function StairsMenuDemo() {
  const [v, setV] = useState('new');
  return (
    <div className="demo-popover-stage">
      <StairsMenu label="정렬" options={options} value={v} onChange={setV} />
    </div>
  );
}
