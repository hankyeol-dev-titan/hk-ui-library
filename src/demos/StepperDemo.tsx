import { Stepper } from '../ui';

export default function StepperDemo() {
  return (
    <div className="demo-sm demo-stack">
      <Stepper label="수강 인원" min={1} max={10} defaultValue={2} unit="명" />
      <Stepper label="할부 개월" min={0} max={12} step={3} defaultValue={3} unit="개월" />
    </div>
  );
}
