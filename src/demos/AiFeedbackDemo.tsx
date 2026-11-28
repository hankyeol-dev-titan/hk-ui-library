import { useState } from 'react';
import { ResponseFeedback } from '../ui';

export default function AiFeedbackDemo() {
  const [log, setLog] = useState('');
  return (
    <div className="demo-stack demo-md">
      <p className="demo-bubble">접근성은 키보드로 끝까지 쓸 수 있는지부터 확인해 보세요.</p>
      <ResponseFeedback onSubmit={(rating, reason) => setLog(`평가: ${rating === 'up' ? '좋아요' : '싫어요'}${reason ? ` / 이유: ${reason}` : ''}`)} />
      {log && <p className="demo-note">{log}</p>}
    </div>
  );
}
