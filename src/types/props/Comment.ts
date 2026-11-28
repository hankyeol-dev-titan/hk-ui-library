/** Comment: 컴포넌트 props 타입. */
import type { CommentData } from '../data/Comment';

export interface CommentThreadProps {
  comments: CommentData[];
  /** 등록 버튼이나 Ctrl+Enter로 새 댓글을 보낼 때 호출된다. 목록은 부모가 관리한다. */
  onSubmit: (text: string) => void;
  onToggleLike?: (id: string) => void;
  onReply?: (id: string) => void;
  title?: string;
  placeholder?: string;
  submitLabel?: string;
  className?: string;
}
