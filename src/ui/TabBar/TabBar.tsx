import { useRef, type KeyboardEvent } from 'react';
import { cx } from '../_shared/cx';
import { Icon } from '../Icon/Icon';
import type { TabBarProps, TabPanelProps } from '../../types/props/TabBar';
import './TabBar.css';

export const tabId = (idBase: string, id: string) => `${idBase}-tab-${id}`;
export const panelId = (idBase: string) => `${idBase}-panel`;

/** 모바일 화면 아래에서 주요 섹션을 오가는 막대. 탭에는 한 번에 들어오고 안에서는 방향키로 이동한다. */
export function TabBar({ items, value, onChange, idBase, label = '주요 섹션', className }: TabBarProps) {
  const refs = useRef(new Map<string, HTMLButtonElement>());

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    let next = index;
    if (e.key === 'ArrowRight') next = (index + 1) % items.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + items.length) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    else return;

    e.preventDefault();
    const target = items[next];
    if (!target) return;
    onChange(target.id);
    refs.current.get(target.id)?.focus();
  };

  return (
    <div className={cx('ui-tab-bar', className)} role="tablist" aria-label={label}>
      {items.map((item, i) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            ref={(el) => {
              if (el) refs.current.set(item.id, el);
              else refs.current.delete(item.id);
            }}
            type="button"
            role="tab"
            id={tabId(idBase, item.id)}
            className="tab"
            aria-selected={selected}
            aria-controls={panelId(idBase)}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <Icon name={item.icon} size={22} />
            {item.label}
            {item.badge ? (
              <b className="badge" aria-label={`${item.badge}건`}>
                {item.badge}
              </b>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/** TabBar가 가리키는 내용 영역. */
export function TabPanel({ idBase, value, children, className }: TabPanelProps) {
  return (
    <div role="tabpanel" id={panelId(idBase)} aria-labelledby={tabId(idBase, value)} tabIndex={0} className={className}>
      {children}
    </div>
  );
}
