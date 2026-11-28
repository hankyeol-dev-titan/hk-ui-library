import { cx } from '../_shared/cx';
import type { BadgeProps } from '../../types/props/Badge';
import './Badge.css';

/** 아이콘이나 탭 위에 붙어 새 소식의 수나 상태를 작게 알려 주는 표시. */
export function Badge({ count = 0, max = 9, dot = false, children, className }: BadgeProps) {
  const show = dot || count > 0;
  return (
    <span className={cx('ui-badge', className)}>
      {children}
      {show && (
        <span className="mark" data-dot={dot || undefined}>
          {!dot && (count > max ? `${max}+` : count)}
          <span className="ui-sr-only">{dot ? ' 새 소식 있음' : `, ${count}건`}</span>
        </span>
      )}
    </span>
  );
}
