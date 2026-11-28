/** Stepper: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface StepperProps {
  label: ReactNode;
  min: number;
  max: number;
  /** 한 번 누를 때 바뀌는 크기. 값은 이 간격으로만 움직인다. */
  step?: number;
  /** 값 뒤에 붙는 단위. 예: "명", "분" */
  unit?: string;
  /** 넘기면 제어 모드. */
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  className?: string;
}
