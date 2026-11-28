import { useEffect, useRef } from 'react';
import { cx } from '../_shared/cx';
import { Icon } from '../Icon/Icon';
import type { HighlightProps, SearchFieldProps } from '../../types/props/SearchField';
import './SearchField.css';

export function SearchField({
  value,
  onChange,
  label = '검색',
  placeholder = '검색어를 입력하세요',
  shortcut,
  controls,
  className,
}: SearchFieldProps) {
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!shortcut) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== shortcut || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement;
      // 다른 입력 칸에서 글자를 치는 중이면 가로채지 않는다
      if (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) return;
      e.preventDefault();
      input.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [shortcut]);

  return (
    <div className={cx('ui-search', className)} role="search">
      <div className="box">
        <Icon name="search" />
        <input
          ref={input}
          type="search"
          value={value}
          placeholder={placeholder}
          aria-label={label}
          aria-controls={controls}
          autoComplete="off"
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && value) onChange('');
          }}
        />
        {value ? (
          <button
            type="button"
            className="clear"
            aria-label="검색어 지우기"
            onClick={() => {
              onChange('');
              input.current?.focus();
            }}
          >
            <Icon name="close" size={16} />
          </button>
        ) : (
          shortcut && <kbd aria-hidden="true">{shortcut}</kbd>
        )}
      </div>
    </div>
  );
}

/** 텍스트 안에서 검색어와 일치하는 부분만 강조한다. 입력값은 HTML이 아니라 글자로만 다룬다. */
export function Highlight({ text, term }: HighlightProps) {
  const i = term ? text.toLowerCase().indexOf(term.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="ui-highlight">{text.slice(i, i + term.length)}</mark>
      {text.slice(i + term.length)}
    </>
  );
}
