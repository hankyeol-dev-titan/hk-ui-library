import { Fragment, useId } from 'react';
import { cx } from '../_shared/cx';
import type { CitedTextProps } from '../../types/props/CitedText';
import './CitedText.css';

/** 본문 속 [번호]를 누르면 아래 출처 목록의 해당 항목으로 이동하고, 사용자가 직접 근거를 확인할 수 있게 한다. */
export function CitedText({ text, sources, className }: CitedTextProps) {
  const base = useId();
  const parts = text.split(/(\[\d+\])/g);
  const known = new Set(sources.map((s) => s.id));

  return (
    <div className={cx('ui-cited', className)}>
      <p>
        {parts.map((part, i) => {
          const m = /^\[(\d+)\]$/.exec(part);
          const n = m ? Number(m[1]) : NaN;
          if (!known.has(n)) return <Fragment key={i}>{part}</Fragment>;
          return (
            <a key={i} className="cite" href={`#${base}-${n}`} aria-label={`출처 ${n}번`} onClick={(e) => {
              e.preventDefault();
              document.getElementById(`${base}-${n}`)?.focus();
            }}>
              {n}
            </a>
          );
        })}
      </p>
      <ol className="sources" aria-label="출처">
        {sources.map((s) => (
          <li key={s.id} id={`${base}-${s.id}`} tabIndex={-1} value={s.id}>
            {s.href ? (
              <a href={s.href} target="_blank" rel="noreferrer">
                {s.title}
              </a>
            ) : (
              s.title
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
