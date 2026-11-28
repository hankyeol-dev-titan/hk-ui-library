/** WaffleMenu: 컴포넌트 props 타입. */
import type { WaffleItem } from '../data/WaffleMenu';

export interface WaffleMenuProps {
  items: WaffleItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  label?: string;
  className?: string;
}
