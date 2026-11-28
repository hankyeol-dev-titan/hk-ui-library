import { useId } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import type { StepperProps } from '../../types/props/Stepper';
import './Stepper.css';

/** 정해진 간격으로만 값을 올리고 내린다. 슬라이더와 달리 값이 딱 떨어진다. */
export function Stepper({
  label,
  min,
  max,
  step = 1,
  unit = '',
  value: valueProp,
  defaultValue,
  onChange,
  className,
}: StepperProps) {
  const labelId = useId();
  const [value, setValue] = useControllable<number>(valueProp, defaultValue ?? min, onChange);
  const clamp = (n: number) => Math.max(min, Math.min(max, n));

  return (
    <div className={cx('ui-stepper', className)}>
      <span id={labelId} className="label">
        {label}
      </span>
      <div className="control" role="group" aria-labelledby={labelId}>
        <button type="button" aria-label={`${step}${unit} 줄이기`} disabled={value <= min} onClick={() => setValue(clamp(value - step))}>
          −
        </button>
        <output aria-live="polite">
          {value}
          {unit}
        </output>
        <button type="button" aria-label={`${step}${unit} 늘리기`} disabled={value >= max} onClick={() => setValue(clamp(value + step))}>
          +
        </button>
      </div>
    </div>
  );
}
