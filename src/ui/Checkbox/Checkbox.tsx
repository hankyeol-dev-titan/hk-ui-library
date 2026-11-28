import { forwardRef, useEffect, useId, useImperativeHandle, useRef } from 'react';
import { cx } from '../_shared/cx';
import type { CheckboxProps } from '../../types/props/Checkbox';
import './Checkbox.css';

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, indeterminate = false, error, className, ...rest },
  ref,
) {
  const inner = useRef<HTMLInputElement>(null);
  const errorId = useId();
  useImperativeHandle(ref, () => inner.current as HTMLInputElement);

  // indeterminate는 HTML 속성이 아니라 DOM 프로퍼티라서 effect로 맞춘다
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <div className={cx('ui-checkbox', className)}>
      <label className="row">
        <input
          ref={inner}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...rest}
        />
        <span className="box" aria-hidden="true" />
        <span className="text">{label}</span>
      </label>
      {error && (
        <p id={errorId} className="error">
          {error}
        </p>
      )}
    </div>
  );
});
