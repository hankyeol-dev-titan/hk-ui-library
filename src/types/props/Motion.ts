/** Motion: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';
import type { ZoomItem } from '../data/Motion';

export type Easing = 'ease-in' | 'ease-out' | 'spring' | 'linear';

export interface MotionTrackProps {
  easing: Easing;
  /** 이 값이 바뀔 때마다 처음부터 다시 움직인다. */
  playKey: number;
  className?: string;
}

export interface BounceProps {
  /** 값이 바뀔 때마다 한 번 튄다. 0이면 아직 튀지 않은 상태. */
  playKey: number;
  children: ReactNode;
  className?: string;
}

export interface StaggerProps {
  children: ReactNode;
  /** 항목 사이의 시간차(ms). */
  step?: number;
  /** 값이 바뀌면 처음부터 다시 등장한다. */
  playKey?: number;
  className?: string;
}

export interface FadeProps {
  show: boolean;
  children: ReactNode;
  className?: string;
}

export interface SlideStepsProps {
  /** 단계별 화면. */
  steps: ReactNode[];
  index: number;
  className?: string;
}

export interface ZoomTransitionProps {
  items: ZoomItem[];
  label: string;
  className?: string;
}
