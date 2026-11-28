import { useState, type CSSProperties } from 'react';
import { cx } from '../_shared/cx';
import type { ProgressiveImageProps } from '../../types/props/ProgressiveImage';
import './ProgressiveImage.css';

const isUrl = (v: string) => /^(https?:|data:|blob:|\/|\.)/.test(v);

/** 이미지가 다 내려오기 전에 흐릿한 미리보기를 먼저 보여 주고, 도착하면 선명하게 바꿔 화면이 덜컥 바뀌지 않게 한다. */
export function ProgressiveImage({ src, alt, placeholder, width = '100%', height = 200, className }: ProgressiveImageProps) {
  const [loadedSrc, setLoadedSrc] = useState<string>();
  const loaded = !!src && loadedSrc === src;
  const bg: CSSProperties = isUrl(placeholder) ? { backgroundImage: `url(${placeholder})` } : { background: placeholder };

  return (
    <div className={cx('ui-progressive', className)} style={{ width, height }} data-loaded={loaded || undefined} aria-busy={!loaded}>
      <div className="low" style={bg} aria-hidden="true" />
      {src && <img src={src} alt={alt} onLoad={() => setLoadedSrc(src)} />}
    </div>
  );
}
