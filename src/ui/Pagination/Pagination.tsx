import { cx } from '../_shared/cx';
import type { PaginationProps } from '../../types/props/Pagination';
import './Pagination.css';

/**
 * 보여 줄 페이지 번호 목록을 만든다. 처음, 끝, 현재 주변만 남기고 나머지는 'gap'으로 줄인다.
 * 줄여도 한 칸뿐이면 … 대신 그 번호를 그대로 보여 준다.
 */
export function getPageItems(current: number, total: number, sibling = 1): Array<number | 'gap'> {
  const keep = new Set<number>([1, total]);
  for (let n = current - sibling; n <= current + sibling; n++) keep.add(n);

  // 처음이나 끝 근처에서도 항목 수가 크게 변하지 않도록 가장자리를 채운다
  const edge = sibling + 2;
  if (current <= edge) for (let n = 2; n <= edge + 1; n++) keep.add(n);
  if (current >= total - edge + 1) for (let n = total - edge; n < total; n++) keep.add(n);

  const sorted = [...keep].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: Array<number | 'gap'> = [];
  sorted.forEach((n, i) => {
    const prev = sorted[i - 1];
    if (prev !== undefined && n - prev > 1) out.push(n - prev === 2 ? n - 1 : 'gap');
    out.push(n);
  });
  return out;
}

export function Pagination({ page, pageCount, onChange, siblingCount = 1, label = '페이지 이동', className }: PaginationProps) {
  const items = getPageItems(page, pageCount, siblingCount);

  return (
    <nav className={cx('ui-pagination', className)} aria-label={label}>
      <button type="button" className="step" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        이전
      </button>
      <ol>
        {items.map((item, i) => (
          <li key={item === 'gap' ? `gap-${i}` : item}>
            {item === 'gap' ? (
              <span className="gap" aria-hidden="true">
                …
              </span>
            ) : (
              <button
                type="button"
                className="num"
                aria-label={`${item}페이지`}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => onChange(item)}
              >
                {item}
              </button>
            )}
          </li>
        ))}
      </ol>
      <button type="button" className="step" disabled={page >= pageCount} onClick={() => onChange(page + 1)}>
        다음
      </button>
    </nav>
  );
}
