import { useOptimistic, useTransition } from 'react';
import { cx } from '../_shared/cx';
import type { OptimisticToggleProps } from '../../types/props/OptimisticToggle';
import './OptimisticToggle.css';

/**
 * 서버 응답을 기다리지 않고 화면을 먼저 바꿔 즉각 반응하는 것처럼 느끼게 하는 좋아요 버튼.
 * React 의 useOptimistic 을 쓰므로 별도 롤백 코드가 없다.
 */
export function OptimisticToggle({ pressed, count, onToggle, onError, label, className }: OptimisticToggleProps) {
  const [shown, setShown] = useOptimistic({ pressed, count }, (_state, next: boolean) => ({ pressed: next, count: count + (next ? 1 : -1) }));
  const [pending, startTransition] = useTransition();

  const click = () => {
    const next = !shown.pressed;
    startTransition(async () => {
      setShown(next);
      try {
        await onToggle(next);
      } catch (e) {
        onError?.(e);
      }
    });
  };

  return (
    <button type="button" className={cx('ui-optimistic', className)} aria-pressed={shown.pressed} aria-busy={pending} aria-label={label} onClick={click}>
      <span aria-hidden="true">{shown.pressed ? '♥' : '♡'}</span>
      <b>{shown.count}</b>
    </button>
  );
}
