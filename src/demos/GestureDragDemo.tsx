import { useState } from 'react';
import { SortableList, type SortableItem } from '../ui';

export default function GestureDragDemo() {
  const [items, setItems] = useState<SortableItem[]>(['HTML', 'CSS', 'JavaScript', 'React'].map((l) => ({ id: l, label: l })));
  return (
    <div className="demo-md">
      <SortableList label="학습 순서" items={items} onReorder={setItems} />
      <p className="demo-note">손잡이를 끌거나, 손잡이에 포커스를 두고 ↑ ↓ 키를 누르세요.</p>
    </div>
  );
}
