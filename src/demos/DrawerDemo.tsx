import { useState } from 'react';
import { Button, Drawer } from '../ui';

export default function DrawerDemo() {
  const [side, setSide] = useState<'left' | 'right' | null>(null);
  return (
    <div className="demo-stage-rel">
      <div className="demo-row">
        <Button onClick={() => setSide('left')}>왼쪽 메뉴</Button>
        <Button variant="line" onClick={() => setSide('right')}>오른쪽 설정</Button>
      </div>
      <Drawer open={side !== null} side={side ?? 'left'} title={side === 'right' ? '설정' : '메뉴'} position="absolute" onClose={() => setSide(null)}>
        <ul className="demo-plain">
          <li><a href="#/drawer">내 강의</a></li>
          <li><a href="#/drawer">수강 후기</a></li>
          <li><a href="#/drawer">고객센터</a></li>
        </ul>
      </Drawer>
    </div>
  );
}
