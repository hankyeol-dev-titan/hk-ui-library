import type { FormHTMLAttributes } from 'react';
import { cx } from '../_shared/cx';
import './Form.css';

export { Field } from './Field';
export { useForm } from './useForm';

/**
 * 입력 칸을 세로로 쌓는 폼.
 * 브라우저 기본 검증 말풍선 대신 우리가 만든 오류 문구를 쓰도록 noValidate를 켜 둔다.
 */
export function Form({ className, children, ...rest }: FormHTMLAttributes<HTMLFormElement>) {
  return (
    <form className={cx('ui-form', className)} noValidate {...rest}>
      {children}
    </form>
  );
}
