/** ChatInput: 컴포넌트 props 타입. */

export interface ChatInputProps {
  /** 보낼 때 문장과 첨부 파일이 함께 전달된다. 보낸 뒤 입력창과 첨부는 비워진다. */
  onSend: (text: string, files: File[]) => void;
  placeholder?: string;
  /** 허용할 파일 형식. input[accept] 와 같다. */
  accept?: string;
  disabled?: boolean;
  className?: string;
}
