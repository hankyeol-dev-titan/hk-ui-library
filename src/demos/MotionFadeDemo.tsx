import { useState } from 'react';
import { Button, Fade } from '../ui';

export default function MotionFadeDemo() {
  const [show, setShow] = useState(true);
  return (
    <div className="demo-stack demo-sm">
      <Button size="sm" variant="line" onClick={() => setShow((s) => !s)}>{show ? '숨기기' : '보이기'}</Button>
      <div className="demo-fade-box">
        <Fade show={show}><div className="demo-bubble">위치는 그대로, 투명도만 바뀌어요.</div></Fade>
      </div>
    </div>
  );
}
