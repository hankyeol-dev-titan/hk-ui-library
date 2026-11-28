import { useId } from 'react';
import { cx } from '../_shared/cx';
import type { ProgressBarProps, ProgressStepsProps } from '../../types/props/ProgressBar';
import './ProgressBar.css';

/** 전체 중 어디까지 왔는지 막대로 보여 준다. */
export function ProgressBar({ value, max = 100, label, showValue = true, className }: ProgressBarProps) {
  const labelId = useId();
  const percent = Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div className={cx('ui-progress', className)}>
      <p className="caption">
        <span id={labelId}>{label}</span>
        {showValue && <b>{Math.round(percent)}%</b>}
      </p>
      <div
        className="bar"
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
      >
        <i style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

/** 여러 단계 중 현재 위치를 보여 준다. 지나온 단계는 채우고 현재 단계는 굵게 표시한다. */
export function ProgressSteps({ steps, current, label = '진행 단계', className }: ProgressStepsProps) {
  return (
    <ol className={cx('ui-progress-steps', className)} aria-label={label} style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
      {steps.map((step, i) => (
        <li key={step} data-state={i < current ? 'done' : i === current ? 'now' : 'todo'} aria-current={i === current ? 'step' : undefined}>
          {step}
        </li>
      ))}
    </ol>
  );
}
