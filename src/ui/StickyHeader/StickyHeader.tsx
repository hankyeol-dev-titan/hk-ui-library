import { useEffect, useRef, useState } from 'react';
import { cx } from '../_shared/cx';
import type { StickyHeaderProps } from '../../types/props/StickyHeader';
import './StickyHeader.css';

/**
 * 스크롤해도 화면 위에 붙어 있는 헤더.
 * 내용이 헤더 밑으로 지나가기 시작하면 data-stuck 이 켜져 경계선으로 위계를 알려 준다.
 * 가장 가까운 스크롤 영역(또는 페이지)의 맨 위에 붙는다.
 */
export function StickyHeader({ children, className }: StickyHeaderProps) {
  const sentinel = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setStuck(entry ? !entry.isIntersecting : false));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinel} className="ui-sticky-sentinel" aria-hidden="true" />
      <header className={cx('ui-sticky-header', className)} data-stuck={stuck || undefined}>
        {children}
      </header>
    </>
  );
}
