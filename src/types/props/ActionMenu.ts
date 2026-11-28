/** ActionMenu: 컴포넌트 props 타입. */
import type { ActionMenuItem } from '../data/ActionMenu';

export interface ActionMenuProps {
  items: ActionMenuItem[];
  /** 버튼의 접근성 이름. 어느 항목의 메뉴인지 알 수 있게 쓴다. 예: "접근성 입문 작업 더 보기" */
  label: string;
  /** kebab은 세로 점, meatballs는 가로 점. */
  variant: 'kebab' | 'meatballs';
  /** 버튼 기준으로 메뉴를 맞추는 방향. */
  align?: 'start' | 'end';
  className?: string;
}
