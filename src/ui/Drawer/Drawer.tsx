import { useId, useRef } from 'react';
import { cx } from '../_shared/cx';
import { useOverlay } from '../_shared/useOverlay';
import type { DrawerProps } from '../../types/props/Drawer';
import './Drawer.css';

/** 화면 가장자리에서 밀려 나오는 패널. 자주 쓰지 않는 메뉴나 보조 기능을 담는다. 닫혀 있을 때는 포커스와 읽기에서 빠진다. */
export function Drawer({ open, onClose, title = '보조 메뉴', side = 'left', position = 'fixed', children, className }: DrawerProps) {
  const ref = useRef<HTMLElement>(null);
  const titleId = useId();
  useOverlay({ open, onClose, container: ref });

  return (
    <div className={cx('ui-drawer', className)} data-open={open || undefined} data-side={side} data-position={position}>
      <div className="scrim" onClick={onClose} hidden={!open} />
      <aside ref={ref} className="panel" role="dialog" aria-modal="true" aria-labelledby={titleId} inert={!open}>
        <h2 id={titleId} className="ui-sr-only">
          {title}
        </h2>
        <button type="button" className="close" aria-label="닫기" onClick={onClose}>
          ✕
        </button>
        {children}
      </aside>
    </div>
  );
}
