/** Modal: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface ModalProps {
  open: boolean;
  /** Esc, 배경 클릭, 닫기 동작이 일어났을 때 호출된다. open을 false로 바꾸는 일은 부모가 한다. */
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** 하단 버튼 영역. 오른쪽 정렬된다. */
  actions?: ReactNode;
  closeOnBackdrop?: boolean;
  className?: string;
}
