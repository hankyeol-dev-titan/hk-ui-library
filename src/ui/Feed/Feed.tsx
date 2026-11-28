import { cx } from '../_shared/cx';
import type { FeedKind } from '../../types/data/Feed';
import type { FeedProps } from '../../types/props/Feed';
import './Feed.css';

const kindLabel: Record<FeedKind, string> = { add: '추가', edit: '수정', delete: '삭제' };

export function Feed({ title = '최근 활동', items, action, freshId, maxHeight = 380, className }: FeedProps) {
  return (
    <section className={cx('ui-feed', className)} aria-label={title}>
      <header>
        <h3>{title}</h3>
        {action}
      </header>
      {/* 새 항목이 들어오면 스크린리더가 추가분만 읽어 준다 */}
      <ol style={{ maxHeight }} aria-live="polite" aria-relevant="additions">
        {items.map((item) => (
          <li key={item.id} data-fresh={item.id === freshId || undefined}>
            <span className="marker" data-kind={item.kind} aria-hidden="true" />
            <p>
              <span className="ui-sr-only">{kindLabel[item.kind]}: </span>
              {item.content}
            </p>
            <time>{item.time}</time>
          </li>
        ))}
      </ol>
    </section>
  );
}
