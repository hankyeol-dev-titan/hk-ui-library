/** SliderControls: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface SliderBaseProps {
  label: ReactNode;
  min: number;
  max: number;
  step?: number;
  /** 값을 화면에 보여 줄 형식. 예: (v) => `${v}명` */
  format?: (value: number) => string;
  className?: string;
}

export interface SliderProps extends SliderBaseProps {
  /** 넘기면 제어 모드. */
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
}

export interface RangeSliderProps extends SliderBaseProps {
  value?: [number, number];
  defaultValue?: [number, number];
  onChange?: (value: [number, number]) => void;
  /** 두 손잡이 사이의 최소 간격. 기본은 step. */
  minGap?: number;
}
