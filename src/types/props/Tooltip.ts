/** Tooltip: 컴포넌트 props 타입. */
import type { ReactElement, ReactNode } from 'react';

export interface TooltipProps {
  content: ReactNode;
  placement?: 'top' | 'right' | 'bottom' | 'left';
  /** 말풍선을 붙일 요소 하나. 포커스를 받을 수 있는 요소여야 키보드로도 볼 수 있다. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  className?: string;
}
