import { useId } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import type { RadioGroupProps } from '../../types/props/RadioButtons';
import './RadioButtons.css';

/** 여러 선택지 중 정확히 하나만 고르게 한다. */
export function RadioGroup({ legend, options, value: valueProp, defaultValue = '', onChange, name, className }: RadioGroupProps) {
  const autoName = useId();
  const [value, setValue] = useControllable<string>(valueProp, defaultValue, onChange);

  return (
    <fieldset className={cx('ui-radio-group', className)}>
      <legend>{legend}</legend>
      {options.map((o) => (
        <label key={o.value} className="option">
          <input
            type="radio"
            name={name ?? autoName}
            value={o.value}
            checked={o.value === value}
            disabled={o.disabled}
            onChange={() => setValue(o.value)}
          />
          <span className="dot" aria-hidden="true" />
          <span className="text">
            <b>{o.label}</b>
            {o.description && <small>{o.description}</small>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
