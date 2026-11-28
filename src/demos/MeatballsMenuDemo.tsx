import { useState } from 'react';
import { MeatballsMenu } from '../ui';

export default function MeatballsMenuDemo() {
  const [last, setLast] = useState('');
  const files = [
    { name: '3회차_실습.zip', size: '4.2MB', ext: 'ZIP', tone: 'mark' },
    { name: '강의계획서.pdf', size: '820KB', ext: 'PDF', tone: 'ink' },
  ];

  return (
    <div className="demo-popover-stage demo-popover-stage--short">
      <div className="demo-files">
        {files.map((f) => (
          <div className="file" key={f.name}>
            <div className="ext" data-tone={f.tone === 'ink' ? 'ink' : undefined}>{f.ext}</div>
            <b>{f.name}</b>
            <small>{f.size}</small>
            <div className="menu-slot">
              <MeatballsMenu
                label={`${f.name} 메뉴`}
                items={[
                  { id: 'dl', label: '다운로드', onSelect: () => setLast(`${f.name} 다운로드`) },
                  { id: 'rn', label: '이름 변경', onSelect: () => setLast(`${f.name} 이름 변경`) },
                  { id: 'rm', label: '삭제', danger: true, onSelect: () => setLast(`${f.name} 삭제`) },
                ]}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="demo-note" role="status">{last || '점 세 개를 눌러 보세요.'}</p>
    </div>
  );
}
