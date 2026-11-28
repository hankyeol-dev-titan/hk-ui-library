/** InlineError: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface InlineErrorProps {
  /** 입력 칸의 aria-describedby 와 연결할 id. */
  id?: string;
  children?: ReactNode;
  className?: string;
}
