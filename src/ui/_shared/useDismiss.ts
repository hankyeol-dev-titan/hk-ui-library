import { useEffect, useRef } from 'react';
import type { DismissOptions } from '../../types/hooks/_shared';

/** 팝오버나 메뉴를 바깥 클릭과 Esc로 닫는다. */
export function useDismiss({ open, onDismiss, inside, returnFocus }: DismissOptions): void {
  const latest = useRef({ onDismiss, inside, returnFocus });

  useEffect(() => {
    latest.current = { onDismiss, inside, returnFocus };
  });

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (latest.current.inside.some((ref) => ref.current?.contains(target))) return;
      latest.current.onDismiss();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      latest.current.onDismiss();
      latest.current.returnFocus?.current?.focus();
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);
}
