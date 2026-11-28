/** BentoMenu: 컴포넌트에 넘기는 데이터 타입. */

export interface BentoItem {
  id: string;
  label: string;
  description?: string;
  href?: string;
  /** 타일 크기. 기본은 한 칸. */
  size?: 'wide' | 'tall';
  tone?: 'dark';
  onSelect?: () => void;
}
