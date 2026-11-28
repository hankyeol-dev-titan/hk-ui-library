/** Pagination: 컴포넌트 props 타입. */

export interface PaginationProps {
  /** 현재 페이지. 1부터 시작한다. */
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  /** 현재 페이지 양옆에 보여 줄 페이지 수. */
  siblingCount?: number;
  label?: string;
  className?: string;
}
