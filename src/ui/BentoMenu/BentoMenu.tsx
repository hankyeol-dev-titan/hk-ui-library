import { useId, useRef, useState } from 'react';
import { cx } from '../_shared/cx';
import { useDismiss } from '../_shared/useDismiss';
import type { BentoMenuProps } from '../../types/props/BentoMenu';
import './BentoMenu.css';

export function BentoMenu({ items, label = '서비스 메뉴', align = 'start', className }: BentoMenuProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const popId = useId();

  useDismiss({ open, onDismiss: () => setOpen(false), inside: [root], returnFocus: trigger });

  return (
    <div ref={root} className={cx('ui-bento', className)} data-align={align}>
      <button
        ref={trigger}
        type="button"
        className="trigger"
        aria-expanded={open}
        aria-controls={popId}
        aria-label={`${label} ${open ? '닫기' : '열기'}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="dots" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      </button>

      <div id={popId} className="pop" hidden={!open}>
        {items.map((item) => {
          const inner = (
            <>
              <b>{item.label}</b>
              {item.description && <span>{item.description}</span>}
            </>
          );
          const common = {
            className: 'tile',
            'data-size': item.size,
            'data-tone': item.tone,
            onClick: () => {
              item.onSelect?.();
              setOpen(false);
            },
          };
          return item.href ? (
            <a key={item.id} href={item.href} {...common}>
              {inner}
            </a>
          ) : (
            <button key={item.id} type="button" {...common}>
              {inner}
            </button>
          );
        })}
      </div>
    </div>
  );
}
