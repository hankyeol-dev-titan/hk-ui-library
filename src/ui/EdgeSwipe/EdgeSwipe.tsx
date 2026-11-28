import { useRef, type PointerEvent } from 'react';
import type { EdgeSwipeOptions } from '../../types/hooks/EdgeSwipe';

/**
 * 화면 가장자리에서 안쪽으로 미는 동작을 감지하는 포인터 핸들러 묶음.
 * 일반 스와이프와 구분하려고 가장자리 영역(zone)에서 시작한 경우만 반응한다.
 * 뒤로 가기·사이드 메뉴처럼 눈에 보이는 버튼이 이미 있는 기능의 지름길로만 쓴다.
 */
export function useEdgeSwipe(onSwipe: () => void, { edge = 'left', zone = 24, distance = 60, onStart, onProgress }: EdgeSwipeOptions = {}) {
  const origin = useRef<number | null>(null);
  const fired = useRef(false);

  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const fromEdge = edge === 'left' ? e.clientX - rect.left : rect.right - e.clientX;
      origin.current = fromEdge <= zone ? e.clientX : null;
      fired.current = false;
      if (origin.current !== null) {
        e.currentTarget.setPointerCapture(e.pointerId);
        onStart?.();
      }
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (origin.current === null) return;
      const inward = edge === 'left' ? e.clientX - origin.current : origin.current - e.clientX;
      onProgress?.(Math.max(0, inward));
      if (!fired.current && inward >= distance) {
        fired.current = true;
        onSwipe();
      }
    },
    onPointerUp: () => {
      origin.current = null;
      onProgress?.(0);
    },
    onPointerCancel: () => {
      origin.current = null;
      onProgress?.(0);
    },
  };
}
