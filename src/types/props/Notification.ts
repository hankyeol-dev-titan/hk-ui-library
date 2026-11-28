/** Notification: 컴포넌트 props 타입. */

export interface NotificationBellProps {
  /** 읽지 않은 알림 수. 0이면 배지를 숨기고, 10 이상은 9+로 줄인다. */
  count: number;
  onClick?: () => void;
  label?: string;
  className?: string;
}
