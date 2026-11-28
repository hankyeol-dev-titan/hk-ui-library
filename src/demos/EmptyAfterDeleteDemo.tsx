import { useState } from 'react';
import { Button, EmptyState } from '../ui';

export default function EmptyAfterDeleteDemo() {
  const [deleted, setDeleted] = useState(true);
  return deleted ? (
    <EmptyState mark="0" title="메모를 모두 지웠어요" actions={<Button variant="mark" onClick={() => setDeleted(false)}>되돌리기</Button>}>
      실수였다면 10초 안에 되돌릴 수 있어요.
    </EmptyState>
  ) : (
    <div className="demo-stack demo-sm">
      <p className="demo-note">메모 5개를 복원했어요.</p>
      <Button variant="line" onClick={() => setDeleted(true)}>다시 지우기</Button>
    </div>
  );
}
