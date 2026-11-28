import { useRef, useState, type PointerEvent } from 'react';
import { cx } from '../_shared/cx';
import type { PinchZoomProps } from '../../types/props/PinchZoom';
import './PinchZoom.css';

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * 두 손가락(또는 Ctrl+휠)으로 확대·축소하고, 확대한 뒤에는 끌어서 움직인다.
 * 같은 조작을 + − 버튼으로도 할 수 있다.
 */
export function PinchZoom({ children, min = 1, max = 4, label, className }: PinchZoomProps) {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchStart = useRef<{ dist: number; scale: number } | null>(null);
  const panStart = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const zoomTo = (s: number) => {
    const next = clamp(s, min, max);
    setScale(next);
    if (next === min) setPos({ x: 0, y: 0 });
  };

  const down = (e: PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinchStart.current = { dist: Math.hypot(a!.x - b!.x, a!.y - b!.y), scale };
      panStart.current = null;
    } else {
      panStart.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
    }
  };
  const move = (e: PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2 && pinchStart.current) {
      const [a, b] = [...pointers.current.values()];
      zoomTo(pinchStart.current.scale * (Math.hypot(a!.x - b!.x, a!.y - b!.y) / pinchStart.current.dist));
    } else if (panStart.current && scale > min) {
      setPos({ x: panStart.current.px + e.clientX - panStart.current.x, y: panStart.current.py + e.clientY - panStart.current.y });
    }
  };
  const up = (e: PointerEvent) => {
    pointers.current.delete(e.pointerId);
    pinchStart.current = null;
    panStart.current = null;
  };

  return (
    <div className={cx('ui-pinch', className)}>
      <div
        className="stage"
        role="img"
        aria-label={`${label}, 현재 ${Math.round(scale * 100)}%`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onWheel={(e) => {
          if (e.ctrlKey) zoomTo(scale * (e.deltaY < 0 ? 1.1 : 0.9));
        }}
      >
        <div className="content" style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})` }}>
          {children}
        </div>
      </div>
      <div className="ctrl" role="group" aria-label="확대 조절">
        <button type="button" aria-label="축소" disabled={scale <= min} onClick={() => zoomTo(scale - 0.5)}>
          −
        </button>
        <output>{Math.round(scale * 100)}%</output>
        <button type="button" aria-label="확대" disabled={scale >= max} onClick={() => zoomTo(scale + 0.5)}>
          +
        </button>
        <button type="button" onClick={() => zoomTo(min)} disabled={scale === min}>
          원래대로
        </button>
      </div>
    </div>
  );
}
