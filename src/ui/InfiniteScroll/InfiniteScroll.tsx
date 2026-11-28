import { useEffect, useRef } from 'react';
import { cx } from '../_shared/cx';
import { Loader } from '../Loader/Loader';
import type { InfiniteScrollProps } from '../../types/props/InfiniteScroll';
import './InfiniteScroll.css';

/**
 * 끝에 다다르면 다음 내용을 자동으로 이어 붙인다.
 * 목록을 훑어보는 용도에 맞고, 푸터나 특정 위치를 찾아야 하는 화면에서는 페이지네이션이 낫다.
 */
export function InfiniteScroll({ children, onLoadMore, hasMore, loading, root, endMessage = '마지막까지 봤어요', className }: InfiniteScrollProps) {
  const sentinel = useRef<HTMLDivElement>(null);
  const latest = useRef(onLoadMore);
  useEffect(() => {
    latest.current = onLoadMore;
  });

  // loading 이 끝날 때마다 다시 관찰해서, 불러온 뒤에도 바닥이 보이면 이어서 불러온다
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore || loading) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) latest.current();
      },
      { root: root?.current ?? null },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, loading, root]);

  return (
    <div className={cx('ui-infinite', className)}>
      {children}
      {hasMore ? (
        <div ref={sentinel} className="foot">
          {loading && <Loader variant="spinner" label="다음 내용을 불러오는 중" />}
        </div>
      ) : (
        <p className="foot end">{endMessage}</p>
      )}
    </div>
  );
}
