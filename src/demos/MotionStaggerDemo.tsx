import { useState } from 'react';
import { Button, Stagger } from '../ui';

export default function MotionStaggerDemo() {
  const [k, setK] = useState(0);
  return (
    <div className="demo-stack demo-sm">
      <Stagger playKey={k}>
        {['공지', '과제', '질문', '후기', '결제'].map((t) => <div key={t} className="demo-pad demo-line">{t}</div>)}
      </Stagger>
      <Button size="sm" variant="line" onClick={() => setK((n) => n + 1)}>다시 등장</Button>
    </div>
  );
}
