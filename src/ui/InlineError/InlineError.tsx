import { cx } from '../_shared/cx';
import type { InlineErrorProps } from '../../types/props/InlineError';
import './InlineError.css';

/** 문제가 생긴 입력 칸 바로 아래에 이유와 해결 방법을 알려 주는 문구. 내용이 없으면 그리지 않는다. */
export function InlineError({ id, children, className }: InlineErrorProps) {
  if (!children) return null;
  return (
    <p id={id} className={cx('ui-inline-error', className)}>
      <b aria-hidden="true">!</b>
      {children}
    </p>
  );
}
