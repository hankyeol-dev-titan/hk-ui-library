import { useRef } from 'react';
import { Fab, useScrollCollapse } from '../ui';

export default function FloatingActionButtonDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const collapsed = useScrollCollapse(ref);
  return (
    <div className="demo-frame">
      <div ref={ref} className="demo-scroll demo-scroll-inner">
        {Array.from({ length: 20 }, (_, i) => (
          <p key={i} className="demo-pad">메모 {i + 1}</p>
        ))}
      </div>
      <Fab position="absolute" label="새 메모" collapsed={collapsed} />
    </div>
  );
}
