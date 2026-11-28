/** LongPress: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';
import type { LongPressAction } from '../data/LongPress';

export interface LongPressMenuProps {
  /** 길게 눌렀을 때 나타날 동작들. 키보드(Shift+F10, 메뉴 키, Enter 길게)용 대안은 같은 메뉴를 연다. */
  actions: LongPressAction[];
  children: ReactNode;
  className?: string;
}
