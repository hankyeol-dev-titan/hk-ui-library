import { useId } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import type { ToggleProps } from '../../types/props/Toggle';
import './Toggle.css';

/** 켜짐과 꺼짐을 즉시 바꾸는 스위치. 누르는 즉시 적용되는 설정에 쓴다. */
export function Toggle({
  label,
  description,
  checked: checkedProp,
  defaultChecked = false,
  onChange,
  disabled,
  onLabel = '켜짐',
  offLabel = '꺼짐',
  className,
}: ToggleProps) {
  const [checked, setChecked] = useControllable<boolean>(checkedProp, defaultChecked, onChange);
  const labelId = useId();
  const descId = useId();

  return (
    <div className={cx('ui-toggle', className)}>
      <div className="text">
        <b id={labelId}>{label}</b>
        {description && <span id={descId}>{description}</span>}
      </div>
      <button
        type="button"
        role="switch"
        className="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={description ? descId : undefined}
        disabled={disabled}
        onClick={() => setChecked(!checked)}
      >
        <span className="state" aria-hidden="true">
          {checked ? onLabel : offLabel}
        </span>
        <i />
      </button>
    </div>
  );
}
