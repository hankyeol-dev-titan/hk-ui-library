import { useState } from 'react';
import { Button, SlideSteps } from '../ui';

const steps = ['1단계 · 계정 만들기', '2단계 · 관심 분야 고르기', '3단계 · 알림 설정'].map((t) => <div key={t} className="demo-pad demo-slide-fill">{t}</div>);

export default function MotionSlideDemo() {
  const [i, setI] = useState(0);
  return (
    <div className="demo-stack demo-md">
      <SlideSteps steps={steps} index={i} />
      <div className="demo-row">
        <Button size="sm" variant="line" disabled={i === 0} onClick={() => setI(i - 1)}>이전</Button>
        <Button size="sm" disabled={i === steps.length - 1} onClick={() => setI(i + 1)}>다음</Button>
      </div>
    </div>
  );
}
