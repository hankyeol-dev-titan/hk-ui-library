/** ResponseVariants: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface ResponseVariantsProps {
  /** 지금까지 만든 답변들. 새 답이 생기면 배열 끝에 추가한다. */
  variants: ReactNode[];
  /** 새 답을 만들어 달라는 요청. variants 에 새 항목을 추가하면 자동으로 그 답으로 넘어간다. */
  onRegenerate: () => void;
  loading?: boolean;
  className?: string;
}
