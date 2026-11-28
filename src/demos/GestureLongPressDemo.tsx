import { useState } from 'react';
import { LongPressMenu } from '../ui';

export default function GestureLongPressDemo() {
  const [log, setLog] = useState('동작을 고르면 여기에 표시돼요');
  return (
    <div className="demo-stack">
      <LongPressMenu
        actions={[
          { id: 'copy', label: '복사', onSelect: () => setLog('복사했어요') },
          { id: 'pin', label: '고정', onSelect: () => setLog('고정했어요') },
          { id: 'del', label: '삭제', danger: true, onSelect: () => setLog('삭제했어요') },
        ]}
      >
        <div className="demo-bubble">이 메시지를 길게 누르세요 (키보드: 포커스 후 Shift+F10)</div>
      </LongPressMenu>
      <p className="demo-note" role="status">{log}</p>
    </div>
  );
}
