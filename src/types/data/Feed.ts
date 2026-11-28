/** Feed: 컴포넌트에 넘기는 데이터 타입. */
import type { ReactNode } from 'react';

export type FeedKind = 'add' | 'edit' | 'delete';

export interface FeedItem {
  id: string;
  kind: FeedKind;
  content: ReactNode;
  /** 표시용 시간. 예: "12분 전" */
  time: string;
}
