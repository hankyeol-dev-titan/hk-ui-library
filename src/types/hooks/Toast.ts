/** Toast: 훅 옵션과 반환값 타입. */
import type { ToastOptions } from '../data/Toast';

export interface ToastApi {
  /** 토스트를 띄우고 id를 돌려준다. */
  push: (options: ToastOptions) => number;
  dismiss: (id: number) => void;
}
