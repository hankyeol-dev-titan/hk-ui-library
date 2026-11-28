/** FilterButton: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface FilterButtonProps {
  /** 펼쳐지는 조건 설정 영역. */
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 걸려 있는 조건의 수. 있으면 버튼에 숫자로 보인다. */
  activeCount?: number;
  label?: string;
  className?: string;
}
