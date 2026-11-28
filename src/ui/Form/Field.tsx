import { useId } from 'react';
import { cx } from '../_shared/cx';
import type { FieldProps } from '../../types/props/Form';
import './Field.css';

/** 라벨, 컨트롤, 도움말, 오류를 한 묶음으로 만든다. 컨트롤은 render prop으로 받는다. */
export function Field({ label, help, error, counter, className, children }: FieldProps) {
  const uid = useId();
  const id = `${uid}-control`;
  const labelId = `${uid}-label`;
  const messageId = `${uid}-message`;
  const hasMessage = Boolean(error || help);

  return (
    <div className={cx('ui-field', className)}>
      <label id={labelId} htmlFor={id} className="label">
        {label}
      </label>
      {children({ id, labelId, describedBy: hasMessage ? messageId : undefined, invalid: Boolean(error) })}
      {(hasMessage || counter) && (
        <div className="meta">
          {error ? (
            <p id={messageId} className="error">
              {error}
            </p>
          ) : help ? (
            <p id={messageId} className="help">
              {help}
            </p>
          ) : (
            <span />
          )}
          {counter && <span className="counter">{counter}</span>}
        </div>
      )}
    </div>
  );
}
