import { useState } from 'react';
import { Bounce, Button } from '../ui';

export default function MotionBounceDemo() {
  const [k, setK] = useState(0);
  return (
    <div className="demo-stack">
      <div className="demo-bounce-stage">
        <Bounce playKey={k}><span className="demo-ball" /></Bounce>
      </div>
      <Button size="sm" onClick={() => setK((n) => n + 1)}>완료!</Button>
    </div>
  );
}
