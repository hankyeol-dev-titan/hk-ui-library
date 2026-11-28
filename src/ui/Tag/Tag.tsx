import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../_shared/cx';
import type { TagFilterProps, TagInputProps, TagProps } from '../../types/props/Tag';
import './Tag.css';

/** 콘텐츠를 분류하거나 상태를 표시하는 짧은 라벨. */
export function Tag({ tone = 'default', status = false, onRemove, removeLabel, children, className }: TagProps) {
  const text = typeof children === 'string' ? children : '태그';
  return (
    <span className={cx('ui-tag', className)} data-tone={tone} data-status={status || undefined} data-removable={onRemove ? true : undefined}>
      {children}
      {onRemove && (
        <button type="button" aria-label={removeLabel ?? `${text} 삭제`} onClick={onRemove}>
          ×
        </button>
      )}
    </span>
  );
}

/** Enter로 태그를 추가하고, × 나 빈 칸에서 Backspace로 지우는 입력. 중복과 빈 값은 무시한다. */
export function TagInput({
  value,
  onChange,
  label,
  placeholder = '입력하고 Enter',
  max = 8,
  maxLength = 12,
  className,
}: TagInputProps) {
  const [draft, setDraft] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  const add = () => {
    const next = draft.trim();
    if (!next || value.includes(next) || value.length >= max) return;
    onChange([...value, next]);
    setDraft('');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      add();
    } else if (e.key === 'Backspace' && !draft && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <div className={cx('ui-tag-input', className)}>
      <label className="label" htmlFor={id}>
        {label}
      </label>
      <div className="tags">
        {value.map((t) => (
          <Tag
            key={t}
            onRemove={() => {
              onChange(value.filter((x) => x !== t));
              input.current?.focus();
            }}
          >
            {t}
          </Tag>
        ))}
      </div>
      <input
        ref={input}
        id={id}
        value={draft}
        maxLength={maxLength}
        placeholder={value.length >= max ? `최대 ${max}개까지 추가할 수 있어요` : placeholder}
        disabled={value.length >= max}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={onKeyDown}
      />
    </div>
  );
}

/** 태그 중 하나를 골라 목록을 거르는 선택용 태그. */
export function TagFilter({ options, value, onChange, label, className }: TagFilterProps) {
  return (
    <div className={cx('ui-tag-filter', className)} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
