/** EdgeSwipe: 훅 옵션과 반환값 타입. */

export interface EdgeSwipeOptions {
  edge?: 'left' | 'right';
  /** 가장자리로 인정하는 폭(px). 이 안에서 시작한 움직임만 반응한다. */
  zone?: number;
  /** 안쪽으로 이만큼(px) 밀어야 동작한다. */
  distance?: number;
  /** 시작 위치가 가장자리 안일 때 호출(시각 단서용, 선택). */
  onStart?: () => void;
  onProgress?: (px: number) => void;
}
