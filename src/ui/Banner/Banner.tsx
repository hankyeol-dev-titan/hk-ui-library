import { cx } from '../_shared/cx';
import type { BannerProps, BannerTone } from '../../types/props/Banner';
import './Banner.css';

const glyph: Record<BannerTone, string> = { info: 'i', warn: '!', bad: '×' };

/** 화면 위쪽이나 콘텐츠 사이에 머무르며 상황을 알리는 막대. 사용자가 닫기 전까지 남는다. */
export function Banner({ tone = 'info', children, action, onClose, className }: BannerProps) {
  return (
    <div className={cx('ui-banner', className)} data-tone={tone} role={tone === 'bad' ? 'alert' : 'status'}>
      <span className="icon" aria-hidden="true">
        {glyph[tone]}
      </span>
      <p>
        {children}
        {action && <span className="action">{action}</span>}
      </p>
      {onClose && (
        <button type="button" className="close" aria-label="닫기" onClick={onClose}>
          ✕
        </button>
      )}
    </div>
  );
}
