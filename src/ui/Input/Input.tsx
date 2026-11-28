import { forwardRef } from 'react';
import { cx } from '../_shared/cx';
import type { InputProps } from '../../types/props/Input';
import './Input.css';

/** 테두리와 앞뒤 칸을 가진 입력 칸. 라벨과 오류까지 필요하면 InputField를 쓴다. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { startAddon, endAddon, invalid, disabled, className, ...rest },
  ref,
) {
  return (
    <div className={cx('ui-input', className)} data-invalid={invalid || undefined} data-disabled={disabled || undefined}>
      {startAddon && <span className="addon">{startAddon}</span>}
      <input ref={ref} disabled={disabled} aria-invalid={invalid || undefined} {...rest} />
      {endAddon && <span className="addon">{endAddon}</span>}
    </div>
  );
});
