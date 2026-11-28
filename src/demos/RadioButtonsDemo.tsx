import { useState } from 'react';
import { RadioGroup } from '../ui';

export default function RadioButtonsDemo() {
  const [value, setValue] = useState('card');

  return (
    <div className="demo-sm demo-stack">
      <RadioGroup
        legend="결제 수단"
        value={value}
        onChange={setValue}
        options={[
          { value: 'card', label: '신용·체크카드', description: '할부 가능' },
          { value: 'bank', label: '계좌이체' },
          { value: 'virtual', label: '가상계좌', description: '입금 확인까지 1시간' },
          { value: 'point', label: '포인트', disabled: true },
        ]}
      />
      <p className="demo-note" role="status">선택: {value}</p>
    </div>
  );
}
