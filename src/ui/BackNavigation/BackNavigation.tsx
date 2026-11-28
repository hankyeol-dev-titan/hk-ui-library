import { useCallback, useState } from 'react';
import { cx } from '../_shared/cx';
import { Icon } from '../Icon/Icon';
import type { ScreenStack } from '../../types/hooks/BackNavigation';
import type { BackButtonProps } from '../../types/props/BackNavigation';
import './BackNavigation.css';

/** 헤더 왼쪽의 뒤로 가기 버튼. 첫 화면에서는 그리지 않는다(useScreenStack 의 canGoBack 으로 조건부 렌더). */
export function BackButton({ label = '뒤로', className, ...rest }: BackButtonProps) {
  return (
    <button type="button" className={cx('ui-back', className)} aria-label={label} {...rest}>
      <Icon name="chevron-left" size={24} strokeWidth={2.2} />
    </button>
  );
}

/**
 * 화면 이동 기록을 쌓는 작은 훅. 앱 라우터가 있다면 그쪽 history 를 쓰고,
 * 라우터 없이 화면 몇 개를 오가는 곳(모바일 시트, 위저드)에서 쓴다.
 */
export function useScreenStack<T>(initial: T): ScreenStack<T> {
  const [stack, setStack] = useState<T[]>([initial]);
  const push = useCallback((screen: T) => setStack((s) => [...s, screen]), []);
  const pop = useCallback(() => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)), []);
  const reset = useCallback(() => setStack([initial]), [initial]);
  return { current: stack[stack.length - 1] ?? initial, stack, canGoBack: stack.length > 1, push, pop, reset };
}
