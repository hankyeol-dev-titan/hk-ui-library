/** TabBar: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';
import type { TabBarItem } from '../data/TabBar';

export interface TabBarProps {
  items: TabBarItem[];
  value: string;
  onChange: (id: string) => void;
  /** 탭과 패널의 id를 서로 연결하는 접두사. TabPanel에도 같은 값을 넘긴다. */
  idBase: string;
  label?: string;
  className?: string;
}

export interface TabPanelProps {
  idBase: string;
  /** 현재 선택된 탭의 id. */
  value: string;
  children: ReactNode;
  className?: string;
}
