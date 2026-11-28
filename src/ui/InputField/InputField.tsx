import { forwardRef, useState } from 'react';
import { Field } from '../Form/Field';
import { Input } from '../Input/Input';
import type { InputFieldProps } from '../../types/props/InputField';

/** 라벨, 입력 칸, 도움말, 오류를 한 번에 묶은 입력 필드. */
export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(function InputField(
  {
    label,
    help,
    error,
    revealable,
    showCount,
    type = 'text',
    endAddon,
    maxLength,
    value,
    defaultValue,
    onChange,
    className,
    ...rest
  },
  ref,
) {
  const [shown, setShown] = useState(false);
  const [length, setLength] = useState(String(defaultValue ?? '').length);
  const count = value !== undefined ? String(value).length : length;
  const reveal = type === 'password' && revealable;

  return (
    <Field
      label={label}
      help={help}
      error={error}
      className={className}
      counter={showCount && maxLength ? `${count} / ${maxLength}` : undefined}
    >
      {({ id, describedBy, invalid }) => (
        <Input
          {...rest}
          ref={ref}
          id={id}
          type={reveal && shown ? 'text' : type}
          value={value}
          defaultValue={defaultValue}
          maxLength={maxLength}
          invalid={invalid}
          aria-describedby={describedBy}
          endAddon={
            reveal ? (
              <button type="button" className="reveal" aria-pressed={shown} onClick={() => setShown((s) => !s)}>
                {shown ? '숨기기' : '보기'}
              </button>
            ) : (
              endAddon
            )
          }
          onChange={(e) => {
            setLength(e.target.value.length);
            onChange?.(e);
          }}
        />
      )}
    </Field>
  );
});
