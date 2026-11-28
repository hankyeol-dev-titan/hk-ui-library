import { useState } from 'react';
import { Button, TopLoadingBar } from '../ui';

export default function TopLoadingBarDemo() {
  const [active, setActive] = useState(false);
  const go = () => {
    setActive(true);
    window.setTimeout(() => setActive(false), 2500);
  };
  return (
    <div className="demo-stage-rel">
      <TopLoadingBar active={active} position="absolute" />
      <Button onClick={go} disabled={active}>페이지 이동</Button>
    </div>
  );
}
