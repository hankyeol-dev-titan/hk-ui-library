import { useState } from 'react';
import { Checkbox, FilterButton } from '../ui';

const levels = ['입문', '초급', '중급', '고급'];

export default function SlidersIconDemo() {
  const [picked, setPicked] = useState<string[]>(['입문']);
  const toggle = (l: string) => setPicked((p) => (p.includes(l) ? p.filter((x) => x !== l) : [...p, l]));
  return (
    <div className="demo-md">
      <FilterButton activeCount={picked.length}>
        <fieldset className="demo-group">
          <legend>난이도</legend>
          {levels.map((l) => (
            <Checkbox key={l} label={l} checked={picked.includes(l)} onChange={() => toggle(l)} />
          ))}
        </fieldset>
      </FilterButton>
    </div>
  );
}
