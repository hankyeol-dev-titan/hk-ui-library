import { useRef } from 'react';
import { cx } from '../_shared/cx';
import { useDismiss } from '../_shared/useDismiss';
import type { CoachMarkProps } from '../../types/props/CoachMark';
import './CoachMark.css';

/** 처음 쓰는 사람에게 특정 기능의 위치와 쓰임을 짚어 알려 주는 안내. */
export function CoachMark({
  open,
  onClose,
  content,
  actionLabel = '알겠어요',
  align = 'end',
  placement = 'bottom',
  children,
  className,
}: CoachMarkProps) {
  const root = useRef<HTMLSpanElement>(null);
  useDismiss({ open, onDismiss: onClose, inside: [root] });

  return (
    <span ref={root} className={cx('ui-coach', className)} data-open={open || undefined} data-align={align} data-placement={placement}>
      {children}
      {open && (
        <span className="pop" role="dialog" aria-label="사용 안내">
          <span className="text">{content}</span>
          <button type="button" onClick={onClose}>
            {actionLabel}
          </button>
        </span>
      )}
    </span>
  );
}
