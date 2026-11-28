import { useEffect, useId, useRef } from 'react';
import { cx } from '../_shared/cx';
import type { ModalProps } from '../../types/props/Modal';
import './Modal.css';

/**
 * 브라우저 기본 <dialog>로 만든 모달.
 * showModal()이 배경 비활성화, 포커스 가두기, Esc 닫기, 닫은 뒤 포커스 복귀를 처리한다.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  actions,
  closeOnBackdrop = true,
  className,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={cx('ui-modal', className)}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      // Esc로 닫혔을 때 부모 상태를 맞춘다. 부모가 먼저 닫은 경우에는 호출하지 않는다.
      onClose={() => {
        if (open) onClose();
      }}
      // 안쪽 여백은 .content가 가져서, dialog 자체를 누른 경우는 배경을 누른 것이다
      onClick={(e) => {
        if (closeOnBackdrop && e.target === e.currentTarget) onClose();
      }}
    >
      <div className="content">
        <h3 id={titleId}>{title}</h3>
        {description && (
          <p id={descId} className="description">
            {description}
          </p>
        )}
        {children}
        {actions && <div className="actions">{actions}</div>}
      </div>
    </dialog>
  );
}
