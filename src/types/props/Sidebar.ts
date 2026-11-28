/** Sidebar: 컴포넌트 props 타입. */
import type { LinkRenderer } from '../common';
import type { SidebarItem } from '../data/Sidebar';

export interface SidebarProps {
  items: SidebarItem[];
  /** 현재 항목의 id. */
  current: string;
  onSelect: (id: string) => void;
  /** 넘기면 접힘 상태를 부모가 제어한다. */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  label?: string;
  /** 라우터의 Link로 바꿔 그리고 싶을 때 사용한다. */
  renderLink?: LinkRenderer;
  className?: string;
}
