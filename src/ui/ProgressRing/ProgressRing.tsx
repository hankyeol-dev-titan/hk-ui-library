import { cx } from '../_shared/cx';
import type { ProgressRingProps } from '../../types/props/ProgressRing';
import './ProgressRing.css';

const R = 50;
const C = 2 * Math.PI * R;

/** 진행률을 원형으로 보여 준다. 좁은 자리에서 목표 달성도를 한눈에 알릴 때 쓴다. */
export function ProgressRing({ value, max = 100, size = 150, label, children, className }: ProgressRingProps) {
  const ratio = Math.min(1, Math.max(0, value / max));
  return (
    <div
      className={cx('ui-ring', className)}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="track" cx="60" cy="60" r={R} />
        <circle className="fill" cx="60" cy="60" r={R} strokeDasharray={C} strokeDashoffset={C * (1 - ratio)} />
      </svg>
      <b className="center">{children ?? `${Math.round(ratio * 100)}%`}</b>
    </div>
  );
}
