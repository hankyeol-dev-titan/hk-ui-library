/** LongPress: 훅 옵션과 반환값 타입. */

export interface LongPressOptions {
  delay?: number;
  /** 누른 채 이 거리(px) 이상 움직이면 취소한다. 스크롤과 구분하기 위해서다. */
  tolerance?: number;
}
