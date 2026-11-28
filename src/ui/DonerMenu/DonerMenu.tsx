import { useId, useRef, useState } from 'react';
import { cx } from '../_shared/cx';
import { useDismiss } from '../_shared/useDismiss';
import type { DonerMenuProps } from '../../types/props/DonerMenu';
import './DonerMenu.css';

/** 길이가 다른 세 줄 아이콘으로 여는 필터 메뉴. */
export function DonerMenu({
  options,
  value,
  onChange,
  label = '필터',
  groupLabel = '상태',
  className,
}: DonerMenuProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const groupId = useId();

  useDismiss({ open, onDismiss: () => setOpen(false), inside: [root], returnFocus: trigger });

  const toggle = (v: string) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);

  return (
    <div ref={root} className={cx('ui-doner', className)}>
      <button
        ref={trigger}
        type="button"
        className="trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="lines" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {label}
        {value.length > 0 && (
          <b className="count" aria-label={`${value.length}개 선택됨`}>
            {value.length}
          </b>
        )}
      </button>

      <div id={panelId} className="panel" hidden={!open}>
        <p id={groupId} className="group-label">
          {groupLabel}
        </p>
        <div className="chips" role="group" aria-labelledby={groupId}>
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              className="chip"
              aria-pressed={value.includes(o.value)}
              onClick={() => toggle(o.value)}
            >
              {o.label}
            </button>
          ))}
        </div>
        <button type="button" className="reset" disabled={value.length === 0} onClick={() => onChange([])}>
          초기화
        </button>
      </div>
    </div>
  );
}
