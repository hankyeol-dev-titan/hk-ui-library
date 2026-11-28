import { useState } from 'react';
import { Badge, Button, Icon } from '../ui';

export default function BadgeDemo() {
  const [n, setN] = useState(3);
  return (
    <div className="demo-stack">
      <div className="demo-row demo-badges">
        <Badge count={n}><Icon name="bell" size={26} /></Badge>
        <Badge dot><Icon name="user" size={26} /></Badge>
        <Badge count={120}><Icon name="home" size={26} /></Badge>
      </div>
      <div className="demo-row">
        <Button size="sm" variant="line" onClick={() => setN((v) => v + 1)}>알림 +1</Button>
        <Button size="sm" variant="line" onClick={() => setN(0)}>모두 읽음</Button>
      </div>
    </div>
  );
}
