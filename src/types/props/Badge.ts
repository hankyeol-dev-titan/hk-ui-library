/** Badge: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface BadgeProps {
  /** 숫자 배지. 0이면 보이지 않는다. */
  count?: number;
  /** 이 값을 넘으면 "9+"처럼 줄여 폭이 늘지 않게 한다. */
  max?: number;
  /** 숫자 없이 새 소식이 있음만 알리는 점. */
  dot?: boolean;
  /** 배지를 붙일 아이콘이나 버튼. */
  children: ReactNode;
  className?: string;
}
