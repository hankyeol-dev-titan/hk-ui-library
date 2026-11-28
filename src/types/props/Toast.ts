/** Toast: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface ToastProviderProps {
  /** 보통 앱 전체. 이 안에서 useToast()를 쓸 수 있다. */
  children: ReactNode;
}
