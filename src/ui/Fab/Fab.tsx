import { useEffect, useState, type RefObject } from 'react';
import { cx } from '../_shared/cx';
import { Icon } from '../Icon/Icon';
import type { FabProps } from '../../types/props/Fab';
import './Fab.css';

/** 스크롤과 상관없이 모서리에 떠 있는 둥근 주 동작 버튼. 한 화면의 가장 중요한 행동 하나에만 쓴다. */
export function Fab({ icon = 'plus', label, collapsed = false, position = 'fixed', className, ...rest }: FabProps) {
  return (
    <button type="button" className={cx('ui-fab', className)} data-collapsed={collapsed || undefined} data-position={position} {...rest}>
      <Icon name={icon} size={22} strokeWidth={2.2} />
      <span className="label">{label}</span>
    </button>
  );
}

/** 스크롤 영역을 내리는 동안은 true, 올리면 false. Fab 의 collapsed 에 연결한다. */
export function useScrollCollapse(ref: RefObject<HTMLElement | null>, threshold = 20): boolean {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = el.scrollTop;
    const onScroll = () => {
      const y = el.scrollTop;
      setCollapsed(y > last && y > threshold);
      last = y;
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [ref, threshold]);

  return collapsed;
}
