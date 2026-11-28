/** HamburgerMenu: 컴포넌트에 넘기는 데이터 타입. */

export interface HamburgerItem {
  id: string;
  label: string;
  href?: string;
  current?: boolean;
  onSelect?: () => void;
}
