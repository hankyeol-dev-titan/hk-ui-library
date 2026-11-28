/** EmptyState: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface EmptyStateProps {
  /** 큰 글자 한두 개나 아이콘. 장식이라 스크린리더는 건너뛴다. */
  mark?: ReactNode;
  title: string;
  /** 왜 비었는지, 무엇을 할 수 있는지 한두 문장. */
  children?: ReactNode;
  /** 버튼 한두 개. 가장 중요한 행동을 먼저 둔다. */
  actions?: ReactNode;
  /** bad 는 오류 화면처럼 문제가 생겼을 때. */
  tone?: 'neutral' | 'bad';
  className?: string;
}
