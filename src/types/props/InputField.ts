/** InputField: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';
import type { InputProps } from './Input';

export interface InputFieldProps extends Omit<InputProps, 'invalid'> {
  label: ReactNode;
  help?: ReactNode;
  error?: string;
  /** type="password"일 때 보기/숨기기 버튼을 붙인다. */
  revealable?: boolean;
  /** maxLength와 함께 쓰면 오른쪽에 글자 수를 보여 준다. */
  showCount?: boolean;
}
