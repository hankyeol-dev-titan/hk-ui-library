/** CoachMark: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface CoachMarkProps {
  open: boolean;
  onClose: () => void;
  /** 안내 문구. */
  content: ReactNode;
  actionLabel?: string;
  /** 말풍선이 대상의 어느 쪽 끝에 맞춰질지. */
  align?: 'start' | 'end';
  placement?: 'bottom' | 'top';
  /** 짚어 줄 대상. 열려 있는 동안 어두운 배경 위로 올라온다. */
  children: ReactNode;
  className?: string;
}
