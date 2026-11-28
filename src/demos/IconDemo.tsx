import { useState } from 'react';
import { Icon, icons, type IconName } from '../ui';

const names = Object.keys(icons) as IconName[];

export default function IconDemo() {
  const [picked, setPicked] = useState<IconName>('search');

  return (
    <div className="demo-icons">
      <ul className="grid">
        {names.map((n) => (
          <li key={n}>
            <button type="button" className="cell" aria-pressed={picked === n} onClick={() => setPicked(n)}>
              <Icon name={n} />
              <span>{n}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="detail">
        <div className="big"><Icon name={picked} size={40} /></div>
        <code>{`<Icon name="${picked}" size={24} />`}</code>
      </div>
    </div>
  );
}
