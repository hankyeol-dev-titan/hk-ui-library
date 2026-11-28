/** SortableList: 컴포넌트에 넘기는 데이터 타입. */
import type { ReactNode } from 'react';

export interface SortableItem {
  id: string;
  label: ReactNode;
}
