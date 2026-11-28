/** PinchZoom: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface PinchZoomProps {
  children: ReactNode;
  min?: number;
  max?: number;
  label: string;
  className?: string;
}
