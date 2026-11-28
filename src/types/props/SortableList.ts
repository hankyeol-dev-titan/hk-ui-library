/** SortableList: 컴포넌트 props 타입. */
import type { SortableItem } from '../data/SortableList';

export interface SortableListProps {
  items: SortableItem[];
  /** 순서가 바뀔 때마다 새 배열을 넘긴다. 부모가 그대로 상태에 저장한다. */
  onReorder: (items: SortableItem[]) => void;
  label: string;
  className?: string;
}
