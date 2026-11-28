/** VeggieBurger: 컴포넌트 props 타입. */
import type { VeggieItem } from '../data/VeggieBurger';

export interface VeggieBurgerProps {
  items: VeggieItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  label?: string;
  className?: string;
}
