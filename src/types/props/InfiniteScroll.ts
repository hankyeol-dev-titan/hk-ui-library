/** InfiniteScroll: 컴포넌트 props 타입. */
import type { ReactNode, RefObject } from 'react';

export interface InfiniteScrollProps {
  children: ReactNode;
  /** 바닥 표시가 보이면 호출된다. 다음 페이지를 불러와 children 을 늘린다. */
  onLoadMore: () => void;
  hasMore: boolean;
  loading: boolean;
  /** 스크롤 영역. 비우면 브라우저 화면 기준. */
  root?: RefObject<Element | null>;
  endMessage?: ReactNode;
  className?: string;
}
