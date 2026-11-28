/** Banner: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

export type BannerTone = 'info' | 'warn' | 'bad';

export interface BannerProps {
  tone?: BannerTone;
  children: ReactNode;
  /** 문구 뒤에 붙는 링크나 버튼. */
  action?: ReactNode;
  /** 넘기면 닫기 버튼이 생긴다. */
  onClose?: () => void;
  className?: string;
}
