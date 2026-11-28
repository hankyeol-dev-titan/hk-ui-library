/** SwipeView: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface SwipeViewProps {
  children: ReactNode;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  label: string;
  /** 이 거리(px)를 넘게 밀면 다음 장으로 넘어간다. */
  threshold?: number;
  className?: string;
}
