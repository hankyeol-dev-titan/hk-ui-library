import { useRef, type KeyboardEvent } from 'react';
import { cx } from '../_shared/cx';
import { panelId, tabId } from '../TabBar/TabBar';
import type { TopTabsProps } from '../../types/props/TopTabs';
import './TopTabs.css';

/** 같은 층위의 콘텐츠를 화면 위쪽 탭으로 나눈다. 탭을 바꿔도 페이지는 이동하지 않는다. 내용 영역은 TabPanel을 쓴다. */
export function TopTabs({ items, value, onChange, idBase, label = '보기 선택', className }: TopTabsProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const next =
      e.key === 'ArrowRight' ? (i + 1) % items.length : e.key === 'ArrowLeft' ? (i - 1 + items.length) % items.length : e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : -1;
    const target = items[next];
    if (!target) return;
    e.preventDefault();
    onChange(target.id);
    refs.current[next]?.focus();
  };

  return (
    <div className={cx('ui-top-tabs', className)} role="tablist" aria-label={label}>
      {items.map((item, i) => (
        <button
          key={item.id}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="tab"
          id={tabId(idBase, item.id)}
          aria-selected={item.id === value}
          aria-controls={panelId(idBase)}
          tabIndex={item.id === value ? 0 : -1}
          onClick={() => onChange(item.id)}
          onKeyDown={(e) => onKeyDown(e, i)}
        >
          {item.label}
          {item.count !== undefined && <small>{item.count}</small>}
        </button>
      ))}
    </div>
  );
}
