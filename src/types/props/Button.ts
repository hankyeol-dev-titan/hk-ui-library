/** Button: 컴포넌트 props 타입. */
import type { ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'solid' | 'mark' | 'line' | 'text' | 'danger' | 'danger-solid';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** true면 스피너를 보여 주고 클릭을 막는다. 포커스는 유지된다. */
  loading?: boolean;
  /** 아이콘만 들어가는 정사각 버튼. 이때는 aria-label을 꼭 넣는다. */
  iconOnly?: boolean;
}
