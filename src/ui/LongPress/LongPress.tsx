import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { cx } from '../_shared/cx';
import type { LongPressOptions } from '../../types/hooks/LongPress';
import type { LongPressMenuProps } from '../../types/props/LongPress';
import './LongPress.css';

/** 일정 시간 누르고 있으면 콜백을 호출하는 포인터 핸들러 묶음. 요소에 펼쳐서(`{...props}`) 쓴다. */
export function useLongPress(onLongPress: () => void, { delay = 500, tolerance = 10 }: LongPressOptions = {}) {
  const timer = useRef<number>(undefined);
  const origin = useRef({ x: 0, y: 0 });
  const fired = useRef(false);

  const cancel = useCallback(() => window.clearTimeout(timer.current), []);

  return {
    onPointerDown: (e: PointerEvent) => {
      fired.current = false;
      origin.current = { x: e.clientX, y: e.clientY };
      timer.current = window.setTimeout(() => {
        fired.current = true;
        onLongPress();
      }, delay);
    },
    onPointerMove: (e: PointerEvent) => {
      if (Math.hypot(e.clientX - origin.current.x, e.clientY - origin.current.y) > tolerance) cancel();
    },
    onPointerUp: cancel,
    onPointerLeave: cancel,
    onPointerCancel: cancel,
    /** 길게 눌러 메뉴가 열린 뒤 손을 뗄 때 click 으로 이어지는 것을 막을 때 쓴다. */
    onClickCapture: (e: { preventDefault: () => void; stopPropagation: () => void }) => {
      if (fired.current) {
        e.preventDefault();
        e.stopPropagation();
        fired.current = false;
      }
    },
    onContextMenu: (e: { preventDefault: () => void }) => e.preventDefault(),
  };
}

/** 요소를 길게 누르면 동작 메뉴가 열린다. 숨은 기능이므로 키보드에서는 메뉴 키나 Shift+F10 으로 같은 메뉴를 연다. */
export function LongPressMenu({ actions, children, className }: LongPressMenuProps) {
  const [open, setOpen] = useState(false);
  const lp = useLongPress(() => setOpen(true));

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) {
      e.preventDefault();
      setOpen(true);
    } else if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div className={cx('ui-longpress', className)} data-open={open || undefined}>
      <div className="target" tabIndex={0} {...lp} onKeyDown={onKeyDown}>
        {children}
      </div>
      {open && (
        <div className="menu" role="menu">
          {actions.map((a, i) => (
            <button
              key={a.id}
              type="button"
              role="menuitem"
              data-danger={a.danger || undefined}
              ref={i === 0 ? (el) => el?.focus() : undefined}
              onClick={() => {
                setOpen(false);
                a.onSelect();
              }}
            >
              {a.label}
            </button>
          ))}
          <button type="button" role="menuitem" onClick={() => setOpen(false)}>
            닫기
          </button>
        </div>
      )}
    </div>
  );
}
