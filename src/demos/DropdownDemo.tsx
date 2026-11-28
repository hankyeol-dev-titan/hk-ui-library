import { useState } from 'react';
import { Dropdown } from '../ui';

const options = [
  { value: 'fe', label: '프론트엔드' },
  { value: 'be', label: '백엔드' },
  { value: 'design', label: '디자인' },
  { value: 'data', label: '데이터', disabled: true },
  { value: 'pm', label: '기획' },
];

export default function DropdownDemo() {
  const [value, setValue] = useState<string | null>(null);

  return (
    <div className="demo-popover-stage">
      <div className="demo-sm">
        <Dropdown
          label="강의 분야"
          options={options}
          value={value}
          onChange={setValue}
          placeholder="분야를 선택하세요"
          help="방향키로 이동하고 Enter로 선택합니다."
        />
      </div>
    </div>
  );
}
