import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import { useDismiss } from '../_shared/useDismiss';
import type { StairsMenuProps } from '../../types/props/StairsMenu';
import './StairsMenu.css';

/** 길이가 점점 달라지는 계단 모양 아이콘으로 정렬 순서 같은 옵션 목록을 여는 메뉴. */
export function StairsMenu({ options, value, defaultValue, onChange, label, className }: StairsMenuProps) {
  const [current, setCurrent] = useControllable<string>(value, defaultValue ?? options[0]?.value ?? '', onChange);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const listId = useId();
  useDismiss({ open, onDismiss: () => setOpen(false), inside: [root], returnFocus: trigger });

  const currentLabel = options.find((o) => o.value === current)?.label ?? '';

  const pick = (v: string) => {
    setCurrent(v);
    setOpen(false);
    trigger.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLLIElement>, i: number) => {
    const sibling = e.currentTarget.parentElement?.children;
    if (e.key === 'ArrowDown') (sibling?.[i + 1] as HTMLElement | undefined)?.focus();
    else if (e.key === 'ArrowUp') (sibling?.[i - 1] as HTMLElement | undefined)?.focus();
    else if (e.key === 'Enter' || e.key === ' ') pick(options[i]?.value ?? current);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={root} className={cx('ui-stairs', className)}>
      <button ref={trigger} type="button" className="trigger" aria-haspopup="listbox" aria-expanded={open} aria-controls={listId} onClick={() => setOpen(!open)}>
        <span className="ico" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        {label}: <b>{currentLabel}</b>
      </button>
      {open && (
        <ul id={listId} className="menu" role="listbox" aria-label={label}>
          {options.map((o, i) => (
            <li key={o.value} role="option" aria-selected={o.value === current} tabIndex={0} ref={i === 0 ? (el) => el?.focus() : undefined} onClick={() => pick(o.value)} onKeyDown={(e) => onKeyDown(e, i)}>
              {o.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
