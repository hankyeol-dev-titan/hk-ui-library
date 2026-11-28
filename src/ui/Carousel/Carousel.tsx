import { Children, useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { cx } from '../_shared/cx';
import { Icon } from '../Icon/Icon';
import type { CarouselProps } from '../../types/props/Carousel';
import './Carousel.css';

export function Carousel({ children, label, slideWidth = '76%', className }: CarouselProps) {
  const slides = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    // 끝까지 스크롤했다면 마지막 슬라이드가 시작점에 닿지 않아도 마지막으로 본다
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 1) {
      setIndex(items.length - 1);
      return;
    }
    let best = 0;
    let gap = Infinity;
    items.forEach((item, i) => {
      const d = Math.abs(item.offsetLeft - el.scrollLeft);
      if (d < gap) {
        gap = d;
        best = i;
      }
    });
    setIndex(best);
  }, []);

  useEffect(() => {
    sync();
  }, [sync, slides.length]);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const target = Math.max(0, Math.min(slides.length - 1, i));
    const item = el.children[target] as HTMLElement | undefined;
    if (!item) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: item.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <div
      className={cx('ui-carousel', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      style={{ '--slide-width': slideWidth } as CSSProperties}
    >
      <div ref={track} className="track" tabIndex={0} onScroll={sync} onKeyDown={onKeyDown}>
        {slides.map((slide, i) => (
          <div
            key={i}
            className="slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${slides.length}개 중 ${i + 1}번째`}
          >
            {slide}
          </div>
        ))}
      </div>

      <div className="controls">
        <button type="button" className="nav" aria-label="이전 슬라이드" disabled={index === 0} onClick={() => go(index - 1)}>
          <Icon name="arrow-left" />
        </button>
        <div className="pager">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1}번째 슬라이드로 이동`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className="nav"
          aria-label="다음 슬라이드"
          disabled={index === slides.length - 1}
          onClick={() => go(index + 1)}
        >
          <Icon name="arrow-right" />
        </button>
      </div>
    </div>
  );
}
