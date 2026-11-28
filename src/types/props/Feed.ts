/** Feed: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';
import type { FeedItem } from '../data/Feed';

export interface FeedProps {
  title?: string;
  /** 위에서 아래로 보여 줄 순서. 최신 항목을 앞에 둔다. */
  items: FeedItem[];
  /** 헤더 오른쪽에 두는 동작. */
  action?: ReactNode;
  /** 이 id의 항목을 잠깐 강조한다. 방금 추가된 항목에 쓴다. */
  freshId?: string;
  maxHeight?: number | string;
  className?: string;
}
