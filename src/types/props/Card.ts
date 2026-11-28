/** Card: 컴포넌트 props 타입. */
import type { MouseEventHandler, ReactNode } from 'react';
import type { LinkRenderer } from '../common';

export interface CardProps {
  as?: 'article' | 'div' | 'li' | 'section';
  className?: string;
  children: ReactNode;
}

export interface CardMediaProps {
  tone?: 'mark' | 'ink' | 'wash';
  /** 이미지가 없을 때 쓰는 도형 장식. children을 넣으면 무시된다. */
  art?: 'circle-square' | 'square-circle';
  children?: ReactNode;
}

export interface CardLinkProps {
  href?: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLElement>;
  renderLink?: LinkRenderer;
}

export interface CardBodyProps {
  children: ReactNode;
}

export interface CardFooterProps {
  /** 버튼이나 링크 같은 카드 하단 동작. */
  children: ReactNode;
}
