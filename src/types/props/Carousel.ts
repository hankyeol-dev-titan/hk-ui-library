/** Carousel: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface CarouselProps {
  /** 슬라이드로 쓸 요소들. 자식 하나가 슬라이드 하나가 된다. */
  children: ReactNode;
  /** 영역의 접근성 이름. 예: "이번 달 강의" */
  label: string;
  /** 슬라이드 하나의 너비. 다음 슬라이드가 살짝 보이도록 100%보다 작게 둔다. */
  slideWidth?: string;
  className?: string;
}
