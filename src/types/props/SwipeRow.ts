/** SwipeRow: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface SwipeRowProps {
  children: ReactNode;
  onDelete: () => void;
  deleteLabel?: string;
  /** 드러나는 버튼의 너비(px). */
  actionWidth?: number;
  className?: string;
}
