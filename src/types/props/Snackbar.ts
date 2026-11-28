/** Snackbar: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface SnackbarProps {
  open: boolean;
  message: ReactNode;
  /** 결과에 이어 바로 할 수 있는 동작. 예: 되돌리기 */
  actionLabel?: string;
  onAction?: () => void;
  /** 시간이 지나거나 동작을 눌렀을 때 호출된다. open을 false로 바꾸는 일은 부모가 한다. */
  onClose: () => void;
  /** 자동으로 닫히기까지의 시간(ms). 기본 5000. */
  duration?: number;
  /** fixed는 화면, absolute는 가장 가까운 position 조상 기준. */
  position?: 'fixed' | 'absolute';
  className?: string;
}
