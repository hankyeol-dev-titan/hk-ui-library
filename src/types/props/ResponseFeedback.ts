/** ResponseFeedback: 컴포넌트 props 타입. */
import type { Rating } from '../data/ResponseFeedback';

export interface ResponseFeedbackProps {
  /** 평가가 확정될 때 호출. 싫어요는 이유를 고른 뒤(건너뛰면 reason 없이) 한 번만 호출된다. */
  onSubmit: (rating: Rating, reason?: string) => void;
  reasons?: string[];
  className?: string;
}
