/** Sidebar: 컴포넌트에 넘기는 데이터 타입. */
import type { IconProps } from '../props/Icon';

export interface SidebarItem {
  id: string;
  label: string;
  icon: IconProps['name'];
  href?: string;
}
