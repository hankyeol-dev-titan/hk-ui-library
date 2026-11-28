import { useRef, useState, type FocusEvent, type PointerEvent } from 'react';
import { cx } from '../_shared/cx';
import type { SwipeRowProps } from '../../types/props/SwipeRow';
import './SwipeRow.css';

/**
 * 목록 항목을 왼쪽으로 밀면 삭제 버튼이 드러난다. 밀기만으로는 지워지지 않고 버튼을 눌러야 지워진다.
 * 버튼은 키보드로도 닿으며, 포커스를 받으면 저절로 드러난다.
 */
export function SwipeRow({ children, onDelete, deleteLabel = '삭제', actionWidth = 88, className }: SwipeRowProps) {
  const [open, setOpen] = useState(false);
  const [dx, setDx] = useState(0);
  const start = useRef<{ x: number; open: boolean } | null>(null);
  const moved = useRef(false);

  const down = (e: PointerEvent) => {
    start.current = { x: e.clientX, open };
    moved.current = false;
  };
  const move = (e: PointerEvent) => {
    const s = start.current;
    if (!s) return;
    const d = e.clientX - s.x;
    if (Math.abs(d) > 4 && !moved.current) {
      moved.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (!moved.current) return;
    const base = s.open ? -actionWidth : 0;
    setDx(Math.min(0, Math.max(-actionWidth * 1.3, base + d)));
  };
  const up = () => {
    if (!start.current) return;
    if (moved.current) setOpen(dx < -actionWidth / 2);
    start.current = null;
    setDx(0);
  };

  const offset = start.current && moved.current ? dx : open ? -actionWidth : 0;

  return (
    <div className={cx('ui-swipe-row', className)} data-open={open || undefined} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <button
        type="button"
        className="action"
        style={{ width: actionWidth }}
        tabIndex={open ? 0 : -1}
        onFocus={(e: FocusEvent) => e.currentTarget && setOpen(true)}
        onClick={onDelete}
      >
        {deleteLabel}
      </button>
      <div
        className="face"
        data-dragging={(start.current && moved.current) || undefined}
        style={{ transform: `translateX(${offset}px)` }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        {children}
      </div>
    </div>
  );
}
