import { useState } from 'react';
import { Button, MotionTrack } from '../ui';

export default function MotionEaseOutDemo() {
  const [k, setK] = useState(1);
  return (
    <div className="demo-stack demo-md">
      <MotionTrack easing="ease-out" playKey={k} />
      <MotionTrack easing="linear" playKey={k} />
      <p className="demo-note">이즈 아웃은 빠르게 들어와 살살 멈춰요. 들어오는 요소와 입력 반응에 써요. 아래 줄은 비교용 linear예요. 토큰: --ui-ease-out</p>
      <Button size="sm" variant="line" onClick={() => setK((n) => n + 1)}>다시 재생</Button>
    </div>
  );
}
