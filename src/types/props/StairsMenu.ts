/** StairsMenu: 컴포넌트 props 타입. */
import type { StairsOption } from '../data/StairsMenu';

export interface StairsMenuProps {
  options: StairsOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** 버튼 앞에 붙는 말. 예: "정렬" */
  label: string;
  className?: string;
}
