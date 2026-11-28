/** Breadcrumb: 컴포넌트 props 타입. */
import type { LinkRenderer } from '../common';
import type { BreadcrumbItem } from '../data/Breadcrumb';

export interface BreadcrumbProps {
  /** 처음부터 현재 페이지까지의 경로. 마지막 항목이 현재 페이지다. */
  items: BreadcrumbItem[];
  /** 이 개수를 넘으면 가운데를 … 로 줄인다. */
  maxItems?: number;
  /** 라우터의 Link로 바꿔 그리고 싶을 때 사용한다. */
  renderLink?: LinkRenderer;
  label?: string;
  className?: string;
}
