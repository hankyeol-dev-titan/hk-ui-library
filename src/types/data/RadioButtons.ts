/** RadioButtons: 컴포넌트에 넘기는 데이터 타입. */
import type { ReactNode } from 'react';

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}
