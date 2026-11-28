/** DonerMenu: 컴포넌트 props 타입. */
import type { DonerOption } from '../data/DonerMenu';

export interface DonerMenuProps {
  options: DonerOption[];
  /** 선택된 값들. 비어 있으면 필터를 걸지 않은 상태다. */
  value: string[];
  onChange: (next: string[]) => void;
  /** 버튼에 보이는 이름. */
  label?: string;
  /** 칩 묶음의 이름. */
  groupLabel?: string;
  className?: string;
}
