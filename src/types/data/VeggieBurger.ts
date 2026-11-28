/** VeggieBurger: 컴포넌트에 넘기는 데이터 타입. */

export interface VeggieItem {
  id: string;
  label: string;
  href?: string;
  onSelect?: () => void;
}
