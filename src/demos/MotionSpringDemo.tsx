import { useState } from 'react';
import { Button, MotionTrack } from '../ui';

export default function MotionSpringDemo() {
  const [k, setK] = useState(1);
  return (
    <div className="demo-stack demo-md">
      <MotionTrack easing="spring" playKey={k} />
      <MotionTrack easing="linear" playKey={k} />
      <p className="demo-note">스프링은 목표를 살짝 지나쳤다 돌아와요. 무게가 있는 느낌을 줘요. 아래 줄은 비교용 linear예요. 토큰: --ui-ease-spring</p>
      <Button size="sm" variant="line" onClick={() => setK((n) => n + 1)}>다시 재생</Button>
    </div>
  );
}
