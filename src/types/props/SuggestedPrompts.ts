/** SuggestedPrompts: 컴포넌트 props 타입. */

export interface SuggestedPromptsProps {
  prompts: string[];
  /** 칩을 누르면 해당 문장이 그대로 전달된다. 바로 전송할지, 입력창에 채울지는 호출하는 쪽이 정한다. */
  onPick: (prompt: string) => void;
  label?: string;
  className?: string;
}
