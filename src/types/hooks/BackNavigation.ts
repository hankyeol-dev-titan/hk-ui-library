/** BackNavigation: 훅 옵션과 반환값 타입. */

export interface ScreenStack<T> {
  current: T;
  stack: T[];
  canGoBack: boolean;
  push: (screen: T) => void;
  pop: () => void;
  reset: () => void;
}
