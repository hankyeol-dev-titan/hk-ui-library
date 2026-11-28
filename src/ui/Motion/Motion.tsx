import { Children, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { cx } from '../_shared/cx';
import { useOverlay } from '../_shared/useOverlay';
import type { BounceProps, FadeProps, MotionTrackProps, SlideStepsProps, StaggerProps, ZoomTransitionProps } from '../../types/props/Motion';
import './Motion.css';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── MotionTrack: 같은 거리를 곡선만 바꿔 비교하는 막대 ───────── */

/** 곡선(easing)이 어떤 느낌을 주는지 보여 주는 트랙. 실제 화면에는 이 토큰(--ui-ease-*)만 가져다 쓴다. */
export function MotionTrack({ easing, playKey, className }: MotionTrackProps) {
  return (
    <div className={cx('ui-motion-track', className)} data-easing={easing}>
      <i key={playKey} />
    </div>
  );
}

/* ───────── Bounce ───────── */

/** 완료·성공 같은 보상 순간에 짧게 통통 튀게 한다. 길게 쓰면 산만해진다. */
export function Bounce({ playKey, children, className }: BounceProps) {
  return (
    <span key={playKey} className={cx('ui-bounce', className)} data-play={playKey > 0 || undefined}>
      {children}
    </span>
  );
}

/* ───────── Stagger ───────── */

/** 여러 요소를 조금씩 시간차를 두고 등장시킨다. 눈이 순서대로 따라가며 목록을 파악하기 쉽다. */
export function Stagger({ children, step = 60, playKey = 0, className }: StaggerProps) {
  return (
    <div key={playKey} className={cx('ui-stagger', className)}>
      {Children.map(children, (child, i) => (
        <div className="item" style={{ '--ui-i': i, '--ui-step': `${step}ms` } as CSSProperties}>
          {child}
        </div>
      ))}
    </div>
  );
}

/* ───────── Fade ───────── */

/** 위치는 두고 투명도만 바꾼다. 사라질 때는 전환이 끝난 뒤에 DOM 에서 빠진다. */
export function Fade({ show, children, className }: FadeProps) {
  const [mounted, setMounted] = useState(show);
  const [visible, setVisible] = useState(show);

  useEffect(() => {
    if (show) {
      setMounted(true);
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    setVisible(false);
    if (reduced()) setMounted(false);
  }, [show]);

  if (!mounted) return null;
  return (
    <div className={cx('ui-fade', className)} data-visible={visible || undefined} onTransitionEnd={() => !show && setMounted(false)}>
      {children}
    </div>
  );
}

/* ───────── SlideSteps ───────── */

/** 앞뒤 단계가 있는 흐름. 앞으로 가면 오른쪽에서, 뒤로 가면 왼쪽에서 들어와 진행 방향을 알려 준다. */
export function SlideSteps({ steps, index, className }: SlideStepsProps) {
  const prev = useRef(index);
  const direction = index >= prev.current ? 'forward' : 'back';
  useEffect(() => {
    prev.current = index;
  }, [index]);

  return (
    <div className={cx('ui-slide-steps', className)}>
      <div key={index} className="pane" data-direction={direction}>
        {steps[index]}
      </div>
    </div>
  );
}

/* ───────── useFlip: 공유 요소 전환 ───────── */

/**
 * 레이아웃이 바뀌어도 같은 요소가 이어서 움직이는 것처럼 보이게 한다(FLIP).
 * dep 이 바뀌어 렌더가 끝난 직후, 이전 위치와 크기에서 새 위치로 애니메이션한다.
 */
export function useFlip(ref: RefObject<HTMLElement | null>, dep: unknown, duration = 350) {
  const prev = useRef<DOMRect | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const next = el.getBoundingClientRect();
    const before = prev.current;
    prev.current = next;
    if (!before || reduced()) return;
    const dx = before.left - next.left;
    const dy = before.top - next.top;
    const sx = before.width / next.width;
    const sy = before.height / next.height;
    if (!dx && !dy && sx === 1 && sy === 1) return;
    el.animate(
      [{ transformOrigin: 'top left', transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }, { transformOrigin: 'top left', transform: 'none' }],
      { duration, easing: 'cubic-bezier(0.1, 0.6, 0.3, 1)' },
    );
  }, [ref, dep, duration]);
}

/* ───────── ZoomTransition ───────── */

/** 작은 타일이 눌린 자리에서 상세 화면 크기로 커지며 열리고, 닫을 때는 같은 자리로 돌아간다. */
export function ZoomTransition({ items, label, className }: ZoomTransitionProps) {
  const [openId, setOpenId] = useState<string>();
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const origin = useRef<DOMRect | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const item = items.find((i) => i.id === openId);

  const open = (id: string, el: HTMLElement) => {
    origin.current = el.getBoundingClientRect();
    opener.current = el;
    setOpenId(id);
  };

  const play = (reverse: boolean, done?: () => void) => {
    const p = panel.current;
    const rootRect = root.current?.getBoundingClientRect();
    const from = origin.current;
    if (!p || !rootRect || !from || reduced()) {
      done?.();
      return;
    }
    const sx = from.width / rootRect.width;
    const sy = from.height / rootRect.height;
    const small = `translate(${from.left - rootRect.left}px, ${from.top - rootRect.top}px) scale(${sx}, ${sy})`;
    const frames = [{ transform: small }, { transform: 'none' }];
    const a = p.animate(reverse ? frames.reverse() : frames, { duration: 320, easing: 'cubic-bezier(0.1, 0.6, 0.3, 1)', fill: 'both' });
    a.onfinish = () => done?.();
  };

  useLayoutEffect(() => {
    if (openId) play(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openId]);

  const close = () => play(true, () => {
    setOpenId(undefined);
    opener.current?.focus();
  });

  useOverlay({ open: !!item, onClose: close, container: panel });

  return (
    <div ref={root} className={cx('ui-zoom', className)}>
      <ul className="grid" aria-label={label}>
        {items.map((it) => (
          <li key={it.id}>
            <button type="button" data-tone={it.tone ?? 'wash'} onClick={(e) => open(it.id, e.currentTarget)}>
              {it.title}
            </button>
          </li>
        ))}
      </ul>
      {item && (
        <div ref={panel} className="panel" role="dialog" aria-modal="true" aria-label={item.title} data-tone={item.tone ?? 'wash'}>
          <button type="button" className="close" onClick={close}>
            닫기
          </button>
          <h3>{item.title}</h3>
          <div>{item.detail}</div>
        </div>
      )}
    </div>
  );
}
