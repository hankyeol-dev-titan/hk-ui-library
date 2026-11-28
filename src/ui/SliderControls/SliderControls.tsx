import { useId, type CSSProperties } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import type { RangeSliderProps, SliderProps } from '../../types/props/SliderControls';
import './SliderControls.css';

/** 손잡이 하나로 값을 조절한다. 키보드 방향키, Home, End는 브라우저 기본 동작을 그대로 쓴다. */
export function Slider({
  label,
  min,
  max,
  step = 1,
  value: valueProp,
  defaultValue,
  onChange,
  format = String,
  className,
}: SliderProps) {
  const id = useId();
  const [value, setValue] = useControllable<number>(valueProp, defaultValue ?? min, onChange);
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className={cx('ui-slider', className)}>
      <p className="caption">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{format(value)}</output>
      </p>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--percent': `${percent}%` } as CSSProperties}
        onChange={(e) => setValue(Number(e.target.value))}
      />
    </div>
  );
}

/** 손잡이 둘로 범위를 정한다. 두 손잡이는 서로를 넘지 못한다. */
export function RangeSlider({
  label,
  min,
  max,
  step = 1,
  minGap = step,
  value: valueProp,
  defaultValue,
  onChange,
  format = String,
  className,
}: RangeSliderProps) {
  const groupId = useId();
  const [value, setValue] = useControllable<[number, number]>(valueProp, defaultValue ?? [min, max], onChange);
  const [lo, hi] = value;
  const left = ((lo - min) / (max - min)) * 100;
  const right = 100 - ((hi - min) / (max - min)) * 100;

  return (
    <div className={cx('ui-range-slider', className)}>
      <p className="caption">
        <span id={groupId}>{label}</span>
        <output>
          {format(lo)} – {format(hi)}
        </output>
      </p>
      <div className="dual" role="group" aria-labelledby={groupId}>
        <div className="rail" />
        <div className="fill" style={{ left: `${left}%`, right: `${right}%` }} />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={lo}
          aria-label="최솟값"
          onChange={(e) => setValue([Math.min(Number(e.target.value), hi - minGap), hi])}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={hi}
          aria-label="최댓값"
          onChange={(e) => setValue([lo, Math.max(Number(e.target.value), lo + minGap)])}
        />
      </div>
    </div>
  );
}
