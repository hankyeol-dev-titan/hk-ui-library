/** EditablePrompt: 컴포넌트 props 타입. */

export interface EditablePromptProps {
  text: string;
  /** 수정한 문장으로 다시 보낸다. 부모가 text 를 바꾸고 새 답변을 요청한다. */
  onResubmit: (next: string) => void;
  className?: string;
}
