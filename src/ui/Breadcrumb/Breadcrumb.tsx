import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import type { LinkRenderer } from '../../types/common';
import type { BreadcrumbProps } from '../../types/props/Breadcrumb';
import './Breadcrumb.css';

const defaultLink: LinkRenderer = ({ children, ...rest }) => <a {...rest}>{children}</a>;

export function Breadcrumb({
  items,
  maxItems = 4,
  renderLink = defaultLink,
  label = '현재 위치',
  className,
}: BreadcrumbProps) {
  const [expanded, setExpanded] = useState(false);
  const firstRevealed = useRef<HTMLLIElement>(null);
  const collapsible = items.length > maxItems;
  const collapsed = collapsible && !expanded;

  // 펼친 직후 첫 번째로 드러난 링크로 포커스를 옮긴다
  useEffect(() => {
    if (expanded) firstRevealed.current?.querySelector<HTMLElement>('a, button')?.focus();
  }, [expanded]);

  const rows: ReactNode[] = [];
  items.forEach((item, i) => {
    const isLast = i === items.length - 1;
    const hidden = collapsed && i >= 1 && i < items.length - 2;

    if (hidden) {
      if (i === 1) {
        rows.push(
          <li key="more">
            <button type="button" className="more" aria-label="생략된 경로 펼치기" onClick={() => setExpanded(true)}>
              …
            </button>
          </li>,
        );
      }
      return;
    }

    rows.push(
      <li key={`${i}-${item.label}`} ref={collapsible && expanded && i === 1 ? firstRevealed : undefined}>
        {isLast ? (
          <span className="current" aria-current="page">
            {item.label}
          </span>
        ) : (
          renderLink({ href: item.href, className: 'link', children: item.label })
        )}
      </li>,
    );
  });

  return (
    <nav className={cx('ui-breadcrumb', className)} aria-label={label}>
      <ol>{rows}</ol>
    </nav>
  );
}
