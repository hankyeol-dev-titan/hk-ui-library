import { useState } from 'react';
import { Button, MotionTrack } from '../ui';

export default function MotionEaseInDemo() {
  const [k, setK] = useState(1);
  return (
    <div className="demo-stack demo-md">
      <MotionTrack easing="ease-in" playKey={k} />
      <MotionTrack easing="linear" playKey={k} />
      <p className="demo-note">이즈 인은 천천히 출발해서 점점 빨라져요. 나가는 요소에 어울려요. 아래 줄은 비교용 linear예요. 토큰: --ui-ease-in</p>
      <Button size="sm" variant="line" onClick={() => setK((n) => n + 1)}>다시 재생</Button>
    </div>
  );
}
