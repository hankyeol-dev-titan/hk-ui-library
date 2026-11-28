import { cx } from '../_shared/cx';
import { icons } from './icons';
import type { IconProps } from '../../types/props/Icon';
import './Icon.css';

export function Icon({ name, size = 20, strokeWidth = 2, title, className, ...rest }: IconProps) {
  return (
    <svg
      className={cx('ui-icon', className)}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {icons[name]}
    </svg>
  );
}
