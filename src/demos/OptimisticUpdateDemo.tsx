import { useState } from 'react';
import { Checkbox, OptimisticToggle } from '../ui';

export default function OptimisticUpdateDemo() {
  const [state, setState] = useState({ pressed: false, count: 12 });
  const [fail, setFail] = useState(false);
  const [error, setError] = useState('');

  const save = async (next: boolean) => {
    setError('');
    await new Promise((r) => setTimeout(r, 1200));
    if (fail) throw new Error('서버 오류');
    setState((s) => ({ pressed: next, count: s.count + (next ? 1 : -1) }));
  };

  return (
    <div className="demo-stack">
      <OptimisticToggle label="이 글 좋아요" pressed={state.pressed} count={state.count} onToggle={save} onError={() => setError('저장하지 못해서 원래대로 돌렸어요.')} />
      <Checkbox label="서버가 실패하게 하기" checked={fail} onChange={(e) => setFail(e.target.checked)} />
      <p className="demo-note" role="status">{error || '버튼은 서버 응답(1.2초)을 기다리지 않고 바로 바뀌어요.'}</p>
    </div>
  );
}
