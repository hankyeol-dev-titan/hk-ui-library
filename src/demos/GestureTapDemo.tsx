import { useState } from 'react';
import { Button } from '../ui';

export default function GestureTapDemo() {
  const [n, setN] = useState(0);
  return (
    <div className="demo-stack">
      <Button size="lg" onClick={() => setN((v) => v + 1)}>눌러 보세요</Button>
      <p className="demo-note">탭 {n}번. 누르는 순간 바로 눌린 모양이 되고, 손을 뗄 때 동작해요.</p>
    </div>
  );
}
