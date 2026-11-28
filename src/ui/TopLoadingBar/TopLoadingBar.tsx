import { useEffect, useState } from 'react';
import { cx } from '../_shared/cx';
import type { TopLoadingBarProps } from '../../types/props/TopLoadingBar';
import './TopLoadingBar.css';

/** 화면 맨 위를 가로지르는 얇은 진행 막대. 페이지 전환이나 데이터 요청이 진행 중임을 방해 없이 알린다. */
export function TopLoadingBar({ active, label = '페이지를 불러오는 중', position = 'fixed', className }: TopLoadingBarProps) {
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (active) {
      setVisible(true);
      setWidth(15);
      // 끝을 모르므로 90%에 가까워질수록 느려진다
      const t = window.setInterval(() => setWidth((w) => w + (90 - w) * 0.18), 250);
      return () => window.clearInterval(t);
    }
    setWidth(100);
    const done = window.setTimeout(() => {
      setVisible(false);
      setWidth(0);
    }, 350);
    return () => window.clearTimeout(done);
  }, [active]);

  if (!visible) return null;

  return (
    <div className={cx('ui-top-bar', className)} data-position={position} role="progressbar" aria-label={label}>
      <i style={{ width: `${width}%` }} />
    </div>
  );
}
