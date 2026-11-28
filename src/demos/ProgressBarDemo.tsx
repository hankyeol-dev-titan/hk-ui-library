import { useState } from 'react';
import { Button, ProgressBar, ProgressSteps } from '../ui';

export default function ProgressBarDemo() {
  const [step, setStep] = useState(1);
  const steps = ['정보 입력', '결제', '완료'];

  return (
    <div className="demo-md demo-stack">
      <ProgressBar label="수강 진도" value={64} />
      <ProgressBar label="강의 정원" value={28} max={30} />
      <ProgressSteps steps={steps} current={step} />
      <div className="demo-row">
        <Button size="sm" variant="line" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>이전</Button>
        <Button size="sm" disabled={step === steps.length - 1} onClick={() => setStep((s) => s + 1)}>다음</Button>
      </div>
    </div>
  );
}
