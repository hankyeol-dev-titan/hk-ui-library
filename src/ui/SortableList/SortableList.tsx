import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { cx } from '../_shared/cx';
import type { SortableListProps } from '../../types/props/SortableList';
import './SortableList.css';

function move<T>(list: T[], from: number, to: number): T[] {
  const next = list.slice();
  const [item] = next.splice(from, 1);
  if (item !== undefined) next.splice(to, 0, item);
  return next;
}

/** 손잡이를 끌어 순서를 바꾸는 목록. 손잡이에 포커스를 두고 ↑ ↓ 키로도 같은 조작을 할 수 있다. */
export function SortableList({ items, onReorder, label, className }: SortableListProps) {
  const [dragId, setDragId] = useState<string>();
  const [status, setStatus] = useState('');
  const listRef = useRef<HTMLUListElement>(null);

  const indexAt = (y: number) => {
    const rows = Array.from(listRef.current?.children ?? []) as HTMLElement[];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i]!.getBoundingClientRect();
      if (y < r.top + r.height / 2) return i;
    }
    return rows.length - 1;
  };

  const onMove = (e: PointerEvent, id: string) => {
    if (dragId !== id) return;
    const from = items.findIndex((i) => i.id === id);
    const to = indexAt(e.clientY);
    if (to !== from && to >= 0) onReorder(move(items, from, to));
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const to = e.key === 'ArrowUp' ? i - 1 : e.key === 'ArrowDown' ? i + 1 : -1;
    if (to < 0 || to >= items.length) return;
    e.preventDefault();
    onReorder(move(items, i, to));
    setStatus(`${to + 1}번째로 옮김`);
    // 순서가 바뀌어도 같은 항목의 손잡이에 포커스가 남도록 다음 프레임에 복원
    const id = items[i]!.id;
    requestAnimationFrame(() => listRef.current?.querySelector<HTMLElement>(`[data-handle="${id}"]`)?.focus());
  };

  return (
    <div className={cx('ui-sortable', className)}>
      <ul ref={listRef} aria-label={label}>
        {items.map((item, i) => (
          <li key={item.id} data-dragging={dragId === item.id || undefined}>
            <button
              type="button"
              className="handle"
              data-handle={item.id}
              aria-label={`${typeof item.label === 'string' ? item.label : '항목'} 순서 바꾸기. 위아래 방향키로 옮겨요`}
              onKeyDown={(e) => onKey(e, i)}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setDragId(item.id);
              }}
              onPointerMove={(e) => onMove(e, item.id)}
              onPointerUp={() => setDragId(undefined)}
              onPointerCancel={() => setDragId(undefined)}
            >
              <span aria-hidden="true">⋮⋮</span>
            </button>
            <span className="label">{item.label}</span>
          </li>
        ))}
      </ul>
      <p className="ui-sr-only" role="status">
        {status}
      </p>
    </div>
  );
}
