import { useCallback, useRef } from 'react';

/**
 * 한 번 탭과 두 번 탭을 구분하는 훅. 반환된 onClick 을 요소에 붙인다.
 * 두 번 탭이 아님이 확정될 때(delay 이후)에만 onSingle 이 호출되므로 두 동작이 겹치지 않는다.
 * onSingle 이 필요 없으면 생략해 즉시 반응하게 한다.
 */
export function useDoubleTap<E extends Element = Element>(onDouble: (e: { clientX: number; clientY: number }) => void, onSingle?: () => void, delay = 280) {
  const timer = useRef<number>(undefined);

  return useCallback(
    (e: React.MouseEvent<E>) => {
      if (timer.current !== undefined) {
        window.clearTimeout(timer.current);
        timer.current = undefined;
        onDouble({ clientX: e.clientX, clientY: e.clientY });
        return;
      }
      timer.current = window.setTimeout(() => {
        timer.current = undefined;
        onSingle?.();
      }, delay);
    },
    [onDouble, onSingle, delay],
  );
}
