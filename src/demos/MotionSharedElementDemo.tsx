import { useRef, useState } from 'react';
import { Button, useFlip } from '../ui';

export default function MotionSharedElementDemo() {
  const [detail, setDetail] = useState(false);
  const thumb = useRef<HTMLDivElement>(null);
  useFlip(thumb, detail);

  return (
    <div className="demo-md demo-stack">
      <div className="demo-shared" data-detail={detail || undefined}>
        <div ref={thumb} className="demo-shared-img" aria-hidden="true" />
        <div>
          <h3>접근성 입문</h3>
          <p className="demo-note">{detail ? '6주 · 주 2회 · 189,000원. 같은 이미지가 상세 화면의 큰 이미지로 이어졌어요.' : '6주 과정'}</p>
        </div>
      </div>
      <Button size="sm" variant="line" onClick={() => setDetail((d) => !d)}>{detail ? '목록으로' : '상세 보기'}</Button>
    </div>
  );
}
