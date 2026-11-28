import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ToastItem, ToastKind, ToastOptions } from '../../types/data/Toast';
import type { ToastApi } from '../../types/hooks/Toast';
import type { ToastProviderProps } from '../../types/props/Toast';
import './Toast.css';

const ToastContext = createContext<ToastApi | null>(null);

const kindLabel: Record<ToastKind, string> = { ok: '성공', warn: '주의', bad: '오류' };

/** 앱 최상단에 한 번 감싸 두면 어디서든 useToast()로 토스트를 띄울 수 있다. */
export function ToastProvider({ children }: ToastProviderProps) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const timers = useRef(new Map<number, number>());

  const dismiss = useCallback((id: number) => {
    window.clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setItems((current) => current.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    ({ kind = 'ok', message, duration = 4000 }: ToastOptions) => {
      const id = nextId.current++;
      setItems((current) => [...current, { id, kind, message, duration }]);
      timers.current.set(id, window.setTimeout(() => dismiss(id), duration));
      return id;
    },
    [dismiss],
  );

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const api = useMemo(() => ({ push, dismiss }), [push, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="ui-toasts" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className="toast" data-kind={t.kind}>
            <span className="mark" aria-hidden="true" />
            <p>
              <span className="ui-sr-only">{kindLabel[t.kind]}: </span>
              {t.message}
            </p>
            <button type="button" className="close" aria-label="알림 닫기" onClick={() => dismiss(t.id)}>
              ×
            </button>
            <i className="timer" style={{ animationDuration: `${t.duration}ms` }} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error('useToast는 ToastProvider 안에서만 사용할 수 있습니다.');
  return api;
}
