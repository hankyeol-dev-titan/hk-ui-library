import { useId, useRef } from 'react';
import { cx } from '../_shared/cx';
import { useOverlay } from '../_shared/useOverlay';
import type { BottomSheetProps, SheetActionProps } from '../../types/props/BottomSheet';
import './BottomSheet.css';

/** 화면 아래에서 올라오는 패널. 모달보다 가볍게 선택지나 추가 정보를 보여 준다. */
export function BottomSheet({ open, onClose, title, children, position = 'fixed', className }: BottomSheetProps) {
  const ref = useRef<HTMLElement>(null);
  const titleId = useId();
  useOverlay({ open, onClose, container: ref });

  if (!open) return null;

  return (
    <div className={cx('ui-bottom-sheet', className)} data-position={position}>
      <div className="scrim" onClick={onClose} />
      <section ref={ref} className="sheet" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="grab" aria-hidden="true" />
        <h3 id={titleId}>{title}</h3>
        {children}
      </section>
    </div>
  );
}

/** 시트 안에 쌓는 한 줄짜리 동작 버튼. */
export function SheetAction({ children, onClick, danger }: SheetActionProps) {
  return (
    <button type="button" className="ui-sheet-action" data-danger={danger || undefined} onClick={onClick}>
      {children}
    </button>
  );
}
