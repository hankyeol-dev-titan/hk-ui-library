/** 공용 타입: 여러 컴포넌트가 함께 쓴다. */
import type { MouseEventHandler, ReactNode } from 'react';

/**
 * 라우터 연동용. Breadcrumb, Sidebar처럼 링크를 그리는 컴포넌트가
 * 기본 <a> 대신 앱의 Link 컴포넌트를 쓰고 싶을 때 renderLink로 넘긴다.
 */
export interface LinkRenderArgs {
  href?: string;
  className?: string;
  children: ReactNode;
  title?: string;
  'aria-current'?: 'page';
  onClick?: MouseEventHandler<HTMLElement>;
}

export type LinkRenderer = (args: LinkRenderArgs) => ReactNode;
