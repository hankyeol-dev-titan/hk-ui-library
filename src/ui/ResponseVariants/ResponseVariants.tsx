import { useEffect, useRef, useState } from 'react';
import { cx } from '../_shared/cx';
import { Icon } from '../Icon/Icon';
import type { ResponseVariantsProps } from '../../types/props/ResponseVariants';
import './ResponseVariants.css';

/** 다시 생성해도 이전 답을 버리지 않고 1/3 처럼 넘겨 볼 수 있게 한다. */
export function ResponseVariants({ variants, onRegenerate, loading = false, className }: ResponseVariantsProps) {
  const [index, setIndex] = useState(Math.max(0, variants.length - 1));
  const prevLen = useRef(variants.length);

  useEffect(() => {
    if (variants.length > prevLen.current) setIndex(variants.length - 1);
    prevLen.current = variants.length;
  }, [variants.length]);

  const i = Math.min(index, variants.length - 1);

  return (
    <div className={cx('ui-variants', className)}>
      <div className="body" aria-live="polite">
        {variants[i]}
      </div>
      <div className="bar">
        {variants.length > 1 && (
          <div className="pager">
            <button type="button" aria-label="이전 답변" disabled={i === 0} onClick={() => setIndex(i - 1)}>
              <Icon name="chevron-left" size={16} />
            </button>
            <span>
              {i + 1} / {variants.length}
            </span>
            <button type="button" aria-label="다음 답변" disabled={i === variants.length - 1} onClick={() => setIndex(i + 1)}>
              <Icon name="chevron-right" size={16} />
            </button>
          </div>
        )}
        <button type="button" className="again" disabled={loading} onClick={onRegenerate}>
          <Icon name="refresh" size={16} />
          {loading ? '만드는 중' : '다시 생성'}
        </button>
      </div>
    </div>
  );
}
