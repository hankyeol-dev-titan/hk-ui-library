import { useState } from 'react';
import { Button, CoachMark } from '../ui';

export default function CoachMarkDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="demo-popover-stage">
      <CoachMark open={open} onClose={() => setOpen(false)} content="여기서 저장한 강의를 모아 볼 수 있어요.">
        <Button variant="mark">보관함</Button>
      </CoachMark>
      {!open && <Button size="sm" variant="line" onClick={() => setOpen(true)}>안내 다시 보기</Button>}
    </div>
  );
}
