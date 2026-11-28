/** Checkbox: 컴포넌트 props 타입. */
import type { InputHTMLAttributes, ReactNode } from 'react';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label: ReactNode;
  /** 하위 항목 일부만 선택된 상태. 시각 상태일 뿐이며 checked 값은 따로 관리한다. */
  indeterminate?: boolean;
  /** 오류 문구. 있으면 입력과 연결해 읽어 준다. */
  error?: string;
}
