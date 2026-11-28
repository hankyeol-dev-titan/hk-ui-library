/** TopTabs: 컴포넌트 props 타입. */
import type { TopTabItem } from '../data/TopTabs';

export interface TopTabsProps {
  items: TopTabItem[];
  value: string;
  onChange: (id: string) => void;
  /** 탭과 패널의 id를 연결하는 접두사. TabPanel(TabBar)에 같은 값을 넘긴다. */
  idBase: string;
  label?: string;
  className?: string;
}
