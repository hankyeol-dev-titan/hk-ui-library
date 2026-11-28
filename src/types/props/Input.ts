/** Input: 컴포넌트 props 타입. */
import type { InputHTMLAttributes, ReactNode } from 'react';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** 입력 칸 앞에 붙는 칸. 단위나 기호를 넣는다. 예: ₩ */
  startAddon?: ReactNode;
  /** 입력 칸 뒤에 붙는 칸. 단위나 버튼을 넣는다. 예: 원 */
  endAddon?: ReactNode;
  invalid?: boolean;
}
