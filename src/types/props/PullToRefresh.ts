/** PullToRefresh: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface PullToRefreshProps {
  children: ReactNode;
  /** 새로 불러오는 동안 pending 인 Promise 를 돌려준다. 끝나면 표시가 접힌다. */
  onRefresh: () => Promise<void>;
  /** 이 거리(px) 이상 당기고 놓으면 새로고침한다. */
  threshold?: number;
  /** 스크롤 영역의 높이. */
  height?: number | string;
  className?: string;
}
