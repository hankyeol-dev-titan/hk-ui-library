import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import { Icon } from '../Icon/Icon';
import type { LinkRenderer } from '../../types/common';
import type { SidebarProps } from '../../types/props/Sidebar';
import './Sidebar.css';

const defaultLink: LinkRenderer = ({ children, ...rest }) => <a {...rest}>{children}</a>;

/** 페이지 옆에 붙는 주 메뉴. 접으면 아이콘만 남겨 본문 공간을 넓힌다. 높이는 부모를 따른다. */
export function Sidebar({
  items,
  current,
  onSelect,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  label = '주 메뉴',
  renderLink = defaultLink,
  className,
}: SidebarProps) {
  const [collapsed, setCollapsed] = useControllable<boolean>(collapsedProp, defaultCollapsed, onCollapsedChange);

  return (
    <aside className={cx('ui-sidebar', className)} aria-label={label} data-collapsed={collapsed || undefined}>
      <button
        type="button"
        className="toggle"
        aria-expanded={!collapsed}
        aria-label={collapsed ? '사이드바 펼치기' : '사이드바 접기'}
        onClick={() => setCollapsed(!collapsed)}
      >
        <Icon name="chevron-left" />
      </button>

      <nav>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {renderLink({
                href: item.href ?? '#',
                className: 'link',
                title: item.label,
                'aria-current': item.id === current ? 'page' : undefined,
                onClick: (e) => {
                  if (!item.href) e.preventDefault();
                  onSelect(item.id);
                },
                children: (
                  <>
                    <Icon name={item.icon} size={22} />
                    <span>{item.label}</span>
                  </>
                ),
              })}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
