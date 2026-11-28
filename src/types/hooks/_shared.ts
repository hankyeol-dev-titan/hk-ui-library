/** _shared: 공용 훅 옵션과 반환값 타입. */
import type { RefObject } from 'react';

export interface DismissOptions {
  open: boolean;
  onDismiss: () => void;
  /** 이 안쪽을 누르는 것은 바깥 클릭으로 보지 않는다. */
  inside: Array<RefObject<HTMLElement | null>>;
  /** Esc로 닫을 때 포커스를 돌려줄 요소. */
  returnFocus?: RefObject<HTMLElement | null>;
}

export interface OverlayOptions {
  open: boolean;
  onClose: () => void;
  container: RefObject<HTMLElement | null>;
}
