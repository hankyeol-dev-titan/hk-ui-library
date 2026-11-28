import { useRef, type KeyboardEvent } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import type { SegmentedControlProps } from '../../types/props/SegmentedControl';
import './SegmentedControl.css';

/** 서로 배타적인 선택지 2~4개를 한 줄에 붙여 두고 하나만 고르게 한다. 방향키로 옮기면 바로 선택된다. */
export function SegmentedControl({ options, value, defaultValue, onChange, label, className }: SegmentedControlProps) {
  const [current, setCurrent] = useControllable<string>(value, defaultValue ?? options[0]?.value ?? '', onChange);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const move = (e: KeyboardEvent, from: number) => {
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    for (let step = 1; step <= options.length; step++) {
      const i = (from + dir * step + options.length * step) % options.length;
      const o = options[i];
      if (o && !o.disabled) {
        setCurrent(o.value);
        refs.current[i]?.focus();
        return;
      }
    }
  };

  return (
    <div className={cx('ui-segmented', className)} role="radiogroup" aria-label={label}>
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={o.value === current}
          tabIndex={o.value === current ? 0 : -1}
          disabled={o.disabled}
          onClick={() => setCurrent(o.value)}
          onKeyDown={(e) => move(e, i)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
