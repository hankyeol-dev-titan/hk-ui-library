/** Drawer: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  side?: 'left' | 'right';
  /** fixed는 화면 전체, absolute는 가장 가까운 position 조상 기준. */
  position?: 'fixed' | 'absolute';
  children: ReactNode;
  className?: string;
}
