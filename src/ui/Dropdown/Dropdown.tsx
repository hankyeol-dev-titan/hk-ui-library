import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import { useDismiss } from '../_shared/useDismiss';
import { Field } from '../Form/Field';
import { Icon } from '../Icon/Icon';
import type { DropdownProps } from '../../types/props/Dropdown';
import './Dropdown.css';

export function Dropdown({
  label,
  options,
  value: valueProp,
  defaultValue = null,
  onChange,
  placeholder = '선택하세요',
  help,
  error,
  name,
  className,
}: DropdownProps) {
  const [value, setValue] = useControllable<string | null>(valueProp, defaultValue, (v) => {
    if (v !== null) onChange?.(v);
  });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const base = useId();
  const valueId = `${base}-value`;
  const optionId = (i: number) => `${base}-option-${i}`;

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = options[selectedIndex];

  useDismiss({ open, onDismiss: () => setOpen(false), inside: [root], returnFocus: trigger });

  // 열리면 목록으로 포커스를 옮겨 키보드 조작을 받는다
  useEffect(() => {
    if (open) list.current?.focus();
  }, [open]);

  const step = (from: number, dir: 1 | -1): number => {
    const len = options.length;
    for (let n = 1; n <= len; n++) {
      const i = (((from + dir * n) % len) + len) % len;
      if (!options[i]?.disabled) return i;
    }
    return from;
  };
  const edge = (dir: 1 | -1): number => (dir === 1 ? step(-1, 1) : step(0, -1));

  const openList = () => {
    setActive(selectedIndex >= 0 ? selectedIndex : edge(1));
    setOpen(true);
  };

  const choose = (i: number) => {
    const option = options[i];
    if (!option || option.disabled) return;
    setValue(option.value);
    setOpen(false);
    trigger.current?.focus();
  };

  const onTriggerKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      openList();
    }
  };

  const onListKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActive((a) => step(a, 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActive((a) => step(a, -1));
        break;
      case 'Home':
        e.preventDefault();
        setActive(edge(1));
        break;
      case 'End':
        e.preventDefault();
        setActive(edge(-1));
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        choose(active);
        break;
      case 'Tab':
        setOpen(false);
        break;
    }
  };

  return (
    <Field label={label} help={help} error={error} className={cx('ui-dropdown', className)}>
      {({ id, labelId, describedBy, invalid }) => (
        <div ref={root} className="control">
          <button
            ref={trigger}
            type="button"
            id={id}
            name={name}
            className="trigger"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-labelledby={`${labelId} ${valueId}`}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            onClick={() => (open ? setOpen(false) : openList())}
            onKeyDown={onTriggerKeyDown}
          >
            <span id={valueId} className={selected ? 'value' : 'placeholder'}>
              {selected ? selected.label : placeholder}
            </span>
            <Icon name="chevron-down" size={18} />
          </button>

          <ul
            ref={list}
            role="listbox"
            className="list"
            aria-labelledby={labelId}
            aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
            tabIndex={-1}
            hidden={!open}
            onKeyDown={onListKeyDown}
          >
            {options.map((o, i) => (
              <li
                key={o.value}
                id={optionId(i)}
                role="option"
                aria-selected={o.value === value}
                aria-disabled={o.disabled || undefined}
                data-active={i === active || undefined}
                onMouseMove={() => !o.disabled && setActive(i)}
                onClick={() => choose(i)}
              >
                {o.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Field>
  );
}
