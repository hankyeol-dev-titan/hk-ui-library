import { useId, useRef } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import { useDismiss } from '../_shared/useDismiss';
import type { VeggieBurgerProps } from '../../types/props/VeggieBurger';
import './VeggieBurger.css';

/** 선 두 개만 쓰는 햄버거 변형. 열리면 X로 바뀌는 전환과 함께 쓰는 경우가 많다. */
export function VeggieBurger({ items, open: openProp, defaultOpen = false, onOpenChange, label = '메뉴', className }: VeggieBurgerProps) {
  const [open, setOpen] = useControllable<boolean>(openProp, defaultOpen, onOpenChange);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  useDismiss({ open, onDismiss: () => setOpen(false), inside: [root], returnFocus: trigger });

  return (
    <div ref={root} className={cx('ui-veggie', className)}>
      <button ref={trigger} type="button" className="trigger" aria-expanded={open} aria-controls={menuId} aria-label={`${label} ${open ? '닫기' : '열기'}`} onClick={() => setOpen(!open)}>
        <i />
        <i />
      </button>
      <ul id={menuId} className="menu" hidden={!open}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={item.href ?? '#'}
              onClick={(e) => {
                if (!item.href) e.preventDefault();
                item.onSelect?.();
                setOpen(false);
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
