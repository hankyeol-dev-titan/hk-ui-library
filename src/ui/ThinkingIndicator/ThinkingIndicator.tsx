import { cx } from '../_shared/cx';
import type { ThinkingIndicatorProps } from '../../types/props/ThinkingIndicator';
import './ThinkingIndicator.css';

/** AI가 답을 만드는 동안 보이는 점 세 개와 문구. 대기 시간이 막연하게 느껴지지 않게 한다. */
export function ThinkingIndicator({ label = '생각하는 중', className }: ThinkingIndicatorProps) {
  return (
    <div className={cx('ui-thinking', className)} role="status">
      <span className="dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{label}</span>
    </div>
  );
}
