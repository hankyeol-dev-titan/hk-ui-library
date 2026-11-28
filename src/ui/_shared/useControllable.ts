import { useCallback, useState } from 'react';

/**
 * 제어/비제어를 모두 지원하는 상태.
 * value를 넘기면 부모가 제어하고, 넘기지 않으면 defaultValue로 내부에서 관리한다.
 */
export function useControllable<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void,
): [T, (next: T) => void] {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;

  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, onChange],
  );

  return [current, set];
}
