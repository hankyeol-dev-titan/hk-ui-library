import { useRef } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import { useDismiss } from '../_shared/useDismiss';
import type { WaffleMenuProps } from '../../types/props/WaffleMenu';
import './WaffleMenu.css';

/** 점 아홉 개 격자 아이콘으로 여는 서비스 모음 메뉴. 여러 서비스 사이를 오갈 때 쓴다. */
export function WaffleMenu({ items, open: openProp, defaultOpen = false, onOpenChange, label = '서비스 모음', className }: WaffleMenuProps) {
  const [open, setOpen] = useControllable<boolean>(openProp, defaultOpen, onOpenChange);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useDismiss({ open, onDismiss: () => setOpen(false), inside: [root], returnFocus: trigger });

  return (
    <div ref={root} className={cx('ui-waffle', className)}>
      <button ref={trigger} type="button" className="trigger" aria-haspopup="true" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)}>
        <span aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      </button>
      {open && (
        <div className="pop">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href ?? '#'}
              onClick={(e) => {
                if (!item.href) e.preventDefault();
                item.onSelect?.();
                setOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
