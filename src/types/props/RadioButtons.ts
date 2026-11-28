/** RadioButtons: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';
import type { RadioOption } from '../data/RadioButtons';

export interface RadioGroupProps {
  legend: ReactNode;
  options: RadioOption[];
  /** 넘기면 제어 모드. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** 폼 제출에 쓸 이름. 생략하면 자동으로 만든다. */
  name?: string;
  className?: string;
}
