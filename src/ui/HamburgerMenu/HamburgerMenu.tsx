import { useEffect, useId, useRef } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import { useDismiss } from '../_shared/useDismiss';
import type { HamburgerMenuProps } from '../../types/props/HamburgerMenu';
import './HamburgerMenu.css';

/**
 * 같은 길이의 가로선 세 개 버튼과, 눌렀을 때 옆에서 나오는 내비게이션 서랍.
 * 버튼은 서랍 위에 떠 있어서 같은 자리에서 닫을 수 있다.
 * 서랍 위쪽 여백은 --ui-hamburger-offset 으로 헤더 높이에 맞춘다.
 */
export function HamburgerMenu({
  items,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  position = 'fixed',
  label = '메뉴',
  className,
}: HamburgerMenuProps) {
  const [open, setOpen] = useControllable<boolean>(openProp, defaultOpen, onOpenChange);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLElement>(null);
  const drawerId = useId();

  useDismiss({ open, onDismiss: () => setOpen(false), inside: [root], returnFocus: trigger });

  // 열리면 첫 항목으로 포커스를 옮긴다
  useEffect(() => {
    if (open) drawer.current?.querySelector<HTMLElement>('a, button')?.focus();
  }, [open]);

  return (
    <div ref={root} className={cx('ui-hamburger', className)} data-position={position} data-open={open || undefined}>
      <button
        ref={trigger}
        type="button"
        className="burger"
        aria-expanded={open}
        aria-controls={drawerId}
        aria-label={`${label} ${open ? '닫기' : '열기'}`}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className="scrim" onClick={() => setOpen(false)} />

      <nav ref={drawer} id={drawerId} className="drawer" aria-label={label}>
        {items.map((item) => {
          const common = {
            className: 'item',
            'aria-current': item.current ? ('page' as const) : undefined,
            onClick: () => {
              item.onSelect?.();
              setOpen(false);
            },
          };
          return item.href ? (
            <a key={item.id} href={item.href} {...common}>
              {item.label}
            </a>
          ) : (
            <button key={item.id} type="button" {...common}>
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
