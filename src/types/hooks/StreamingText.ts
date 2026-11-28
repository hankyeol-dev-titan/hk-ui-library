/** StreamingText: 훅 옵션과 반환값 타입. */

/** useStreamingText 두 번째 인자. */
export interface StreamingOptions {
  /** 한 번에 붙일 글자 수. 기본 2. */
  charsPerTick?: number;
  /** 글자를 붙이는 간격(ms). 기본 30. */
  interval?: number;
  /** false면 처음부터 전체 문장을 보여 준다. 기본 true. */
  autoStart?: boolean;
}

export interface StreamingState {
  text: string;
  streaming: boolean;
  stop: () => void;
  restart: () => void;
}
