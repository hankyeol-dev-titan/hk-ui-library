/** HamburgerMenu: 컴포넌트 props 타입. */
import type { HamburgerItem } from '../data/HamburgerMenu';

export interface HamburgerMenuProps {
  items: HamburgerItem[];
  /** 넘기면 제어 모드. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * fixed: 화면 전체를 기준으로 서랍이 열린다.
   * absolute: 가장 가까운 position 조상(relative 등)을 기준으로 열린다.
   */
  position?: 'fixed' | 'absolute';
  label?: string;
  className?: string;
}
