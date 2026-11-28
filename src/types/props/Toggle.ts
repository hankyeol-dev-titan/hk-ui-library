/** Toggle: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface ToggleProps {
  label: ReactNode;
  description?: ReactNode;
  /** 넘기면 제어 모드. */
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** 스위치 안에 보이는 글자. 색을 구분하지 못해도 상태를 알 수 있게 한다. */
  onLabel?: string;
  offLabel?: string;
  className?: string;
}
