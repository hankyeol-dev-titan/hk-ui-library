import { cx } from '../_shared/cx';
import { Icon } from '../Icon/Icon';
import type { NotificationBellProps } from '../../types/props/Notification';
import './Notification.css';

/** 종 아이콘 버튼과 읽지 않은 알림 배지. */
export function NotificationBell({ count, onClick, label = '알림', className }: NotificationBellProps) {
  return (
    <button
      type="button"
      className={cx('ui-bell', className)}
      aria-label={count > 0 ? `${label} ${count}건` : `${label}, 새 알림 없음`}
      onClick={onClick}
    >
      <Icon name="bell" size={22} />
      {count > 0 && (
        <b className="badge" aria-hidden="true">
          {count > 9 ? '9+' : count}
        </b>
      )}
    </button>
  );
}
