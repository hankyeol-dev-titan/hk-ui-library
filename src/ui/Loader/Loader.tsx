import { cx } from '../_shared/cx';
import type { LoaderProps } from '../../types/props/Loader';
import './Loader.css';

export function Loader({ variant = 'spinner', label, className }: LoaderProps) {
  // 막대는 끝을 알 수 없는 진행 표시라서 aria-valuenow 없이 progressbar로 둔다
  const role = variant === 'bar' ? 'progressbar' : 'status';

  return (
    <div className={cx('ui-loader', className)} data-variant={variant} role={role} aria-label={label}>
      {variant === 'bars' && (
        <>
          <i />
          <i />
          <i />
          <i />
        </>
      )}
      {variant === 'dots' && (
        <>
          <i />
          <i />
          <i />
        </>
      )}
      {variant === 'skeleton' && (
        <>
          <i className="avatar" />
          <i className="line-1" />
          <i className="line-2" />
        </>
      )}
      {variant === 'bar' && <i />}
    </div>
  );
}
