/** BentoMenu: 컴포넌트 props 타입. */
import type { BentoItem } from '../data/BentoMenu';

export interface BentoMenuProps {
  items: BentoItem[];
  /** 버튼의 접근성 이름. "열기" 또는 "닫기"가 뒤에 붙는다. */
  label?: string;
  /** 버튼 기준으로 팝업을 맞추는 방향. */
  align?: 'start' | 'center' | 'end';
  className?: string;
}
