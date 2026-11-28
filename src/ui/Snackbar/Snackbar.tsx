import { useEffect, useRef } from 'react';
import { cx } from '../_shared/cx';
import type { SnackbarProps } from '../../types/props/Snackbar';
import './Snackbar.css';

/** 결과를 알리면서 동작 하나를 함께 제안하는 알림. 토스트와 달리 버튼이 있다. */
export function Snackbar({
  open,
  message,
  actionLabel,
  onAction,
  onClose,
  duration = 5000,
  position = 'fixed',
  className,
}: SnackbarProps) {
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });

  // 메시지가 바뀌면 타이머를 다시 시작한다
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => closeRef.current(), duration);
    return () => window.clearTimeout(t);
  }, [open, message, duration]);

  if (!open) return null;

  return (
    <div className={cx('ui-snackbar', className)} data-position={position} role="status">
      <span className="message">{message}</span>
      {actionLabel && (
        <button
          type="button"
          className="action"
          onClick={() => {
            onAction?.();
            onClose();
          }}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
