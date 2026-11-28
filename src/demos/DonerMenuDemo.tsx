import { useState } from 'react';
import { DonerMenu, Tag } from '../ui';

const options = [
  { value: 'open', label: '모집 중' },
  { value: 'full', label: '정원 마감' },
  { value: 'done', label: '종료' },
];

export default function DonerMenuDemo() {
  const [value, setValue] = useState<string[]>(['open']);

  return (
    <div className="demo-popover-stage demo-popover-stage--short">
      <DonerMenu options={options} value={value} onChange={setValue} label="강의 필터" groupLabel="강의 상태" />
      <div className="demo-row">
        {value.length === 0 ? (
          <span className="demo-note">필터 없음 · 전체 강의</span>
        ) : (
          value.map((v) => <Tag key={v}>{options.find((o) => o.value === v)?.label ?? v}</Tag>)
        )}
      </div>
    </div>
  );
}
