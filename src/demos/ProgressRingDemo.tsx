import { useState } from 'react';
import { Button, ProgressRing } from '../ui';

export default function ProgressRingDemo() {
  const [v, setV] = useState(60);
  return (
    <div className="demo-stack">
      <ProgressRing value={v} label="이번 달 수강 목표" />
      <div className="demo-row">
        <Button size="sm" variant="line" onClick={() => setV((n) => Math.max(0, n - 10))}>−10</Button>
        <Button size="sm" variant="line" onClick={() => setV((n) => Math.min(100, n + 10))}>+10</Button>
      </div>
    </div>
  );
}
