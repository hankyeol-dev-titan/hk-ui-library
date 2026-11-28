/** Toast: 컴포넌트에 넘기는 데이터 타입. */
import type { ReactNode } from 'react';

export type ToastKind = 'ok' | 'warn' | 'bad';

export interface ToastOptions {
  kind?: ToastKind;
  message: ReactNode;
  /** 자동으로 사라지기까지의 시간(ms). 기본 4000. */
  duration?: number;
}

export interface ToastItem {
  id: number;
  kind: ToastKind;
  message: ReactNode;
  duration: number;
}
