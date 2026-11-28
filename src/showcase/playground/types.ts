import type { ComponentType, ReactNode } from 'react';

/** 속성 조정 탭이 들고 있는 props 값 */
export type Args = Record<string, unknown>;

export interface PlaygroundCtx {
  args: Args;
  /** 값 일부를 바꾼다 */
  set: (patch: Args) => void;
}

/**
 * 컴포넌트 하나의 속성 조정 설정.
 * 조정 칸은 `props` 이름으로 src/types 를 읽어 자동으로 만든다. 여기에는 자동으로 못 정하는 것만 적는다.
 */
export interface PlaygroundConfig {
  /** 컴포넌트 이름. 코드 미리보기와 기본값 읽기에 쓴다. */
  name: string;
  // 컴포넌트마다 props 가 달라서 여기서는 느슨하게 받는다. 실제 검사는 `props` 타입 정의를 따른다.
  component: ComponentType<any>;
  /** src/types 의 props 타입 이름. 예: 'ButtonProps' */
  props: string;
  /** 처음 값. 필수 데이터(items 등)와 보기 좋은 예제 값을 넣는다. */
  args?: Args;
  /** 조정 칸에서 숨길 props */
  hide?: string[];
  /** 물려받은 HTML 속성 중 조정 칸을 만들 것 (disabled, placeholder 등) */
  html?: string[];
  /** 숫자 props 에 슬라이더를 붙인다. [최소, 최대, 간격] */
  ranges?: Record<string, [number, number, number?]>;
  /**
   * 이벤트 처리. 기본으로는 onChange → value/checked/page, onXxxChange → xxx, onClose → open=false 를 자동으로 잇는다.
   * 다르게 처리할 이벤트만 적는다. 돌려준 값은 컴포넌트에 그대로 돌아간다(Promise 가 필요한 이벤트용).
   */
  on?: Record<string, (ctx: PlaygroundCtx, ...args: any[]) => unknown>;
  /** 무대 아래에 붙는 버튼 (예: 다시 재생) */
  actions?: Array<{ label: string; run: (ctx: PlaygroundCtx) => void }>;
  /** 컴포넌트를 감쌀 틀 (스크롤 상자, 기준 상자 등) */
  wrap?: (element: ReactNode, ctx: PlaygroundCtx) => ReactNode;
  /** 조정할 때 알아 두면 좋은 점 */
  note?: string;
}
