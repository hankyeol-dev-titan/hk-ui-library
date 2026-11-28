import { useEffect, useRef } from 'react';
import type { OverlayOptions } from '../../types/hooks/_shared';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * 모달이 아닌 오버레이(바텀시트, 드로어)의 접근성 처리.
 * 열리면 첫 요소로 포커스를 옮기고, Tab을 안쪽에 가두고, Esc로 닫고, 닫히면 열기 전 위치로 포커스를 돌려준다.
 */
export function useOverlay({ open, onClose, container }: OverlayOptions): void {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const root = container.current;
    const opener = document.activeElement as HTMLElement | null;
    root?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !root) return;
      const items = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      opener?.focus?.();
    };
  }, [open, container]);
}
