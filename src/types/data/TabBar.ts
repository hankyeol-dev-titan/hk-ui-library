/** TabBar: 컴포넌트에 넘기는 데이터 타입. */
import type { IconProps } from '../props/Icon';

export interface TabBarItem {
  id: string;
  label: string;
  icon: IconProps['name'];
  /** 읽지 않은 수 같은 배지. 0이거나 없으면 보이지 않는다. */
  badge?: number;
}
