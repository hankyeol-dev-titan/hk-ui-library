import { useRef, useState, type PointerEvent } from 'react';
import { cx } from '../_shared/cx';
import type { PullToRefreshProps } from '../../types/props/PullToRefresh';
import './PullToRefresh.css';

/** 목록 맨 위에서 아래로 당겼다 놓으면 새로 불러온다. 마우스로도 끌 수 있고, 항상 보이는 새로고침 버튼도 함께 둔다. */
export function PullToRefresh({ children, onRefresh, threshold = 70, height = 360, className }: PullToRefreshProps) {
  const [pull, setPull] = useState(0);
  const [busy, setBusy] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const startY = useRef<number | null>(null);

  const run = async () => {
    setBusy(true);
    try {
      await onRefresh();
    } finally {
      setBusy(false);
      setPull(0);
    }
  };

  const down = (e: PointerEvent) => {
    if (busy || (scroller.current?.scrollTop ?? 0) > 0) return;
    startY.current = e.clientY;
  };
  const move = (e: PointerEvent) => {
    if (startY.current === null) return;
    const d = e.clientY - startY.current;
    if (d <= 0) {
      setPull(0);
      return;
    }
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
    setPull(Math.min(threshold * 1.6, d * 0.5)); // 당길수록 무거워지도록 절반만 따라온다
  };
  const up = () => {
    if (startY.current === null) return;
    startY.current = null;
    if (pull >= threshold) {
      setPull(threshold * 0.7);
      void run();
    } else setPull(0);
  };

  const ready = pull >= threshold;

  return (
    <div className={cx('ui-ptr', className)} data-busy={busy || undefined} data-ready={ready || undefined}>
      <div className="head">
        <span>{busy ? '불러오는 중…' : ready ? '놓으면 새로고침' : '아래로 당겨 새로고침'}</span>
        <button type="button" disabled={busy} onClick={() => void run()}>
          새로고침
        </button>
      </div>
      <div
        ref={scroller}
        className="scroller"
        style={{ height }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <div className="indicator" style={{ height: pull }} aria-hidden="true">
          <i style={{ transform: `rotate(${(pull / threshold) * 270}deg)` }} />
        </div>
        <div className="body" data-pulling={(pull > 0 && !busy) || undefined}>
          {children}
        </div>
      </div>
    </div>
  );
}
