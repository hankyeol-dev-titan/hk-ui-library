import { useState } from 'react';
import { Button, StreamingText, ThinkingIndicator, useStreamingText } from '../ui';

const answer = '접근성은 키보드만으로 모든 기능을 쓸 수 있는지부터 확인하면 좋아요.';

export default function AiThinkingDemo() {
  const [phase, setPhase] = useState<'idle' | 'thinking' | 'answer'>('idle');
  const s = useStreamingText(answer, { autoStart: false });

  const ask = () => {
    setPhase('thinking');
    window.setTimeout(() => {
      setPhase('answer');
      s.restart();
    }, 2000);
  };

  return (
    <div className="demo-stack demo-md">
      <Button onClick={ask} disabled={phase === 'thinking'}>질문하기</Button>
      {phase === 'thinking' && <ThinkingIndicator />}
      {phase === 'answer' && <StreamingText text={s.text} streaming={s.streaming} />}
    </div>
  );
}
