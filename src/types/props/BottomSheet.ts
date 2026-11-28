/** BottomSheet: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  /** fixed는 화면 전체, absolute는 가장 가까운 position 조상 기준. */
  position?: 'fixed' | 'absolute';
  className?: string;
}

export interface SheetActionProps {
  children: ReactNode;
  onClick?: () => void;
  danger?: boolean;
}
