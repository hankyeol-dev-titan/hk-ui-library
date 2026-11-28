import { useState } from 'react';
import { PullToRefresh } from '../ui';

export default function GesturePullToRefreshDemo() {
  const [version, setVersion] = useState(1);
  const refresh = () => new Promise<void>((r) => window.setTimeout(() => { setVersion((v) => v + 1); r(); }, 1200));
  return (
    <div className="demo-md">
      <PullToRefresh onRefresh={refresh} height={300}>
        {Array.from({ length: 6 }, (_, i) => <p key={i} className="demo-pad demo-line">새소식 {version}-{i + 1}</p>)}
      </PullToRefresh>
    </div>
  );
}
