/** Motion: 컴포넌트에 넘기는 데이터 타입. */
import type { ReactNode } from 'react';

export interface ZoomItem {
  id: string;
  title: string;
  /** 타일 색. */
  tone?: 'mark' | 'ink' | 'wash';
  detail: ReactNode;
}
