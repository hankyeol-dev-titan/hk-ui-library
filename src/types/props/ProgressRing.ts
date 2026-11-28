/** ProgressRing: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export interface ProgressRingProps {
  value: number;
  max?: number;
  /** px 단위 지름. 기본 150. */
  size?: number;
  /** 스크린리더가 읽어 줄 이름. 예: "이번 달 저축 목표" */
  label: string;
  /** 가운데에 보일 내용. 기본은 퍼센트. */
  children?: ReactNode;
  className?: string;
}
