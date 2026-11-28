import { cx } from '../_shared/cx';
import type { EmptyStateProps } from '../../types/props/EmptyState';
import './EmptyState.css';

/**
 * 첫 사용, 검색 결과 없음, 오프라인, 권한 필요, 모두 완료, 삭제 직후, 오류, 잠김 같은 빈 화면을 하나로 처리한다.
 * 상황마다 달라지는 것은 mark·문구·버튼뿐이라 컴포넌트를 나누지 않는다.
 */
export function EmptyState({ mark, title, children, actions, tone = 'neutral', className }: EmptyStateProps) {
  return (
    <section className={cx('ui-empty', className)} data-tone={tone}>
      {mark && (
        <div className="mark" aria-hidden="true">
          {mark}
        </div>
      )}
      <h3>{title}</h3>
      {children && <p>{children}</p>}
      {actions && <div className="actions">{actions}</div>}
    </section>
  );
}
