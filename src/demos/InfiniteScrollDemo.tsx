import { useRef, useState } from 'react';
import { InfiniteScroll } from '../ui';

const PAGE = 8;
const TOTAL = 40;

export default function InfiniteScrollDemo() {
  const [count, setCount] = useState(PAGE);
  const [loading, setLoading] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const more = () => {
    setLoading(true);
    window.setTimeout(() => {
      setCount((c) => Math.min(TOTAL, c + PAGE));
      setLoading(false);
    }, 700);
  };

  return (
    <div ref={root} className="demo-scroll">
      <InfiniteScroll root={root} onLoadMore={more} hasMore={count < TOTAL} loading={loading}>
        {Array.from({ length: count }, (_, i) => (
          <p key={i} className="demo-pad demo-line">게시글 {i + 1}</p>
        ))}
      </InfiniteScroll>
    </div>
  );
}
