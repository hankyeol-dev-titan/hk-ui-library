/** Fab: 컴포넌트 props 타입. */
import type { ButtonHTMLAttributes } from 'react';
import type { IconName } from './Icon';

export interface FabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon?: IconName;
  /** 글자 라벨. collapsed 일 때는 화면에서만 숨고, 스크린리더에는 계속 읽힌다. */
  label: string;
  /** true면 아이콘만 남긴다. */
  collapsed?: boolean;
  /** fixed는 화면 모서리, absolute는 가장 가까운 position 조상의 모서리. */
  position?: 'fixed' | 'absolute';
}
