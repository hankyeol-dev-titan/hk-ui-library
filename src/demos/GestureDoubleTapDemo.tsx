import { useState } from 'react';
import { useDoubleTap } from '../ui';

export default function GestureDoubleTapDemo() {
  const [liked, setLiked] = useState(false);
  const [opened, setOpened] = useState(0);
  const onClick = useDoubleTap<HTMLDivElement>(() => setLiked(true), () => setOpened((n) => n + 1));
  return (
    <div className="demo-stack demo-sm">
      <div className="demo-photo" onClick={onClick} role="button" tabIndex={0} aria-label="사진. 두 번 탭하면 좋아요" onKeyDown={(e) => e.key === 'Enter' && setLiked((v) => !v)}>
        <span aria-hidden="true">{liked ? '♥' : ''}</span>
      </div>
      <p className="demo-note">{liked ? '좋아요를 눌렀어요' : '두 번 탭하면 좋아요'} · 한 번 탭 {opened}회</p>
    </div>
  );
}
