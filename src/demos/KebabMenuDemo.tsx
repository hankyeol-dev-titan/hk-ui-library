import { useState } from 'react';
import { KebabMenu } from '../ui';

export default function KebabMenuDemo() {
  const [last, setLast] = useState('아직 선택한 동작이 없습니다.');
  const act = (s: string) => () => setLast(`"${s}" 실행`);

  return (
    <div className="demo-popover-stage demo-popover-stage--short">
      <ul className="demo-rows demo-md" style={{ width: '100%' }}>
        {['접근성 입문', '디자인 시스템'].map((t) => (
          <li key={t}>
            <span><b>{t}</b><small>수강생 24명</small></span>
            <KebabMenu
              label={`${t} 더보기`}
              items={[
                { id: 'edit', label: '수정', onSelect: act(`${t} 수정`), shortcut: 'E' },
                { id: 'copy', label: '복제', onSelect: act(`${t} 복제`) },
                { id: 'del', label: '삭제', danger: true, onSelect: act(`${t} 삭제`) },
              ]}
            />
          </li>
        ))}
      </ul>
      <p className="demo-note" role="status">{last}</p>
    </div>
  );
}
