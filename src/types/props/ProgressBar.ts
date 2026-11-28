/** ProgressBar: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface ProgressBarProps {
  value: number;
  max?: number;
  label: ReactNode;
  /** 오른쪽에 퍼센트를 보여 준다. */
  showValue?: boolean;
  className?: string;
}

export interface ProgressStepsProps {
  steps: string[];
  /** 현재 단계의 순서. 0부터 시작한다. */
  current: number;
  label?: string;
  className?: string;
}
