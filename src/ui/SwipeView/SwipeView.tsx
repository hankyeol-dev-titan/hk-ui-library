import { Children, useRef, useState, type PointerEvent } from 'react';
import { cx } from '../_shared/cx';
import { useControllable } from '../_shared/useControllable';
import { Icon } from '../Icon/Icon';
import type { SwipeViewProps } from '../../types/props/SwipeView';
import './SwipeView.css';

/** 손가락이나 마우스로 쓸어 한 장씩 넘기는 보기. 같은 조작을 이전/다음 버튼으로도 제공한다. */
export function SwipeView({ children, index: indexProp, defaultIndex = 0, onIndexChange, label, threshold = 50, className }: SwipeViewProps) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useControllable<number>(indexProp, defaultIndex, onIndexChange);
  const [dx, setDx] = useState(0);
  const start = useRef<number | null>(null);
  const last = slides.length - 1;

  const go = (i: number) => setIndex(Math.min(last, Math.max(0, i)));

  const down = (e: PointerEvent) => {
    start.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (start.current === null) return;
    let d = e.clientX - start.current;
    // 처음이나 끝에서는 저항을 주어 더 갈 곳이 없음을 알린다
    if ((index === 0 && d > 0) || (index === last && d < 0)) d /= 3;
    setDx(d);
  };
  const up = () => {
    if (start.current === null) return;
    if (dx < -threshold) go(index + 1);
    else if (dx > threshold) go(index - 1);
    start.current = null;
    setDx(0);
  };

  return (
    <div className={cx('ui-swipe-view', className)} role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="viewport" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <div className="track" data-dragging={dx !== 0 || undefined} style={{ transform: `translateX(calc(${-index * 100}% + ${dx}px))` }}>
          {slides.map((s, i) => (
            <div key={i} className="slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${slides.length}`} aria-hidden={i !== index} inert={i !== index}>
              {s}
            </div>
          ))}
        </div>
      </div>
      <div className="bar">
        <button type="button" aria-label="이전" disabled={index === 0} onClick={() => go(index - 1)}>
          <Icon name="chevron-left" size={18} />
        </button>
        <span className="dots">
          {slides.map((_, i) => (
            <i key={i} data-on={i === index || undefined} />
          ))}
        </span>
        <button type="button" aria-label="다음" disabled={index === last} onClick={() => go(index + 1)}>
          <Icon name="chevron-right" size={18} />
        </button>
      </div>
    </div>
  );
}
