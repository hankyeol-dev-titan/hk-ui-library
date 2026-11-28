/** BackNavigation: 컴포넌트 props 타입. */
import type { ButtonHTMLAttributes } from 'react';

export interface BackButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label?: string;
}
