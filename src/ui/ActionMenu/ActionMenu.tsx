import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../_shared/cx';
import { useDismiss } from '../_shared/useDismiss';
import type { ActionMenuProps } from '../../types/props/ActionMenu';
import './ActionMenu.css';

/** 점 세 개 버튼으로 여는 동작 메뉴. KebabMenu와 MeatballsMenu가 이 컴포넌트를 쓴다. */
export function ActionMenu({ items, label, variant, align = 'end', className }: ActionMenuProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const menuId = useId();

  useDismiss({ open, onDismiss: () => setOpen(false), inside: [root], returnFocus: trigger });

  // 열리면 첫 항목으로 포커스를 옮긴다
  useEffect(() => {
    if (open) menu.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    const nodes = Array.from(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    const i = nodes.indexOf(document.activeElement as HTMLElement);
    const focusAt = (n: number) => nodes[(n + nodes.length) % nodes.length]?.focus();

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusAt(i + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusAt(i - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusAt(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      focusAt(nodes.length - 1);
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={root} className={cx('ui-action-menu', className)} data-variant={variant} data-align={align}>
      <button
        ref={trigger}
        type="button"
        className="trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
      >
        <i />
        <i />
        <i />
      </button>

      <ul ref={menu} id={menuId} role="menu" className="menu" hidden={!open} onKeyDown={onKeyDown}>
        {items.map((item) => (
          <li key={item.id} role="none">
            <button
              type="button"
              role="menuitem"
              data-danger={item.danger || undefined}
              onClick={() => {
                item.onSelect();
                setOpen(false);
                trigger.current?.focus();
              }}
            >
              {item.label}
              {item.shortcut && <kbd>{item.shortcut}</kbd>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
