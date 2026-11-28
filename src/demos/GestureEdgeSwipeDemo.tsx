import { useState } from 'react';
import { Button, useEdgeSwipe } from '../ui';

export default function GestureEdgeSwipeDemo() {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(0);
  const edge = useEdgeSwipe(() => setOpen(true), { onProgress: setHint });
  return (
    <div className="demo-frame demo-edge" {...edge}>
      <i className="demo-edge-hint" style={{ width: Math.min(hint, 60) }} aria-hidden="true" />
      <div className="demo-pad demo-stack">
        <p className="demo-note">왼쪽 가장자리(24px)에서 안쪽으로 미세요.</p>
        <Button size="sm" variant="line" onClick={() => setOpen(true)}>메뉴 열기</Button>
      </div>
      {open && (
        <nav className="demo-side" aria-label="사이드 메뉴">
          <Button size="sm" variant="line" onClick={() => setOpen(false)}>닫기</Button>
          <a href="#/gesture-edge-swipe">내 강의</a>
          <a href="#/gesture-edge-swipe">설정</a>
        </nav>
      )}
    </div>
  );
}
