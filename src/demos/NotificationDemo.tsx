import { useState } from 'react';
import { Button, NotificationBell, useToast } from '../ui';

export default function NotificationDemo() {
  const toast = useToast();
  const [count, setCount] = useState(3);

  return (
    <div className="demo-stack">
      <div className="demo-row">
        <NotificationBell count={count} onClick={() => setCount(0)} />
        <Button variant="line" size="sm" onClick={() => setCount((c) => c + 4)}>알림 추가</Button>
      </div>
      <div className="demo-row">
        <Button onClick={() => toast.push({ kind: 'ok', message: '저장했습니다.' })}>성공</Button>
        <Button variant="line" onClick={() => toast.push({ kind: 'warn', message: '정원이 거의 찼습니다.' })}>주의</Button>
        <Button variant="danger" onClick={() => toast.push({ kind: 'bad', message: '저장하지 못했습니다.', duration: 6000 })}>오류</Button>
      </div>
    </div>
  );
}
