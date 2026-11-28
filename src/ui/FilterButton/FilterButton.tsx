import { useId } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import { Icon } from '../Icon/Icon';
import type { FilterButtonProps } from '../../types/props/FilterButton';
import './FilterButton.css';

/** 가로선 위에 손잡이가 달린 아이콘으로 여는 필터 패널. 버튼 아래에 패널이 이어 붙는다. */
export function FilterButton({ children, open: openProp, defaultOpen = false, onOpenChange, activeCount = 0, label = '필터', className }: FilterButtonProps) {
  const [open, setOpen] = useControllable<boolean>(openProp, defaultOpen, onOpenChange);
  const panelId = useId();

  return (
    <div className={cx('ui-filter', className)} data-open={open || undefined}>
      <button type="button" className="trigger" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
        <Icon name="sliders" />
        {label}
        {activeCount > 0 && <b aria-label={`조건 ${activeCount}개`}>{activeCount}</b>}
      </button>
      <div id={panelId} className="panel" hidden={!open}>
        {children}
      </div>
    </div>
  );
}
