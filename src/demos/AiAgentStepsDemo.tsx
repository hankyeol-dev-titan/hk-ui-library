import { useEffect, useState } from 'react';
import { AgentSteps, Button, type AgentStep } from '../ui';

const labels = ['요청 이해하기', '자료 찾아 읽기', '초안 쓰기', '표현 다듬기'];

export default function AiAgentStepsDemo() {
  const [at, setAt] = useState(1);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (at >= labels.length || failed) return;
    const t = window.setTimeout(() => setAt(at + 1), 1400);
    return () => window.clearTimeout(t);
  }, [at, failed]);

  const steps: AgentStep[] = labels.map((label, i) => ({
    id: label,
    label,
    status: i < at ? 'done' : i === at ? (failed ? 'error' : 'running') : 'pending',
    detail: i === 1 && at > 1 ? '문서 12개를 읽었어요' : undefined,
  }));

  return (
    <div className="demo-stack demo-md">
      <AgentSteps steps={steps} />
      <div className="demo-row">
        <Button size="sm" variant="line" onClick={() => { setAt(0); setFailed(false); }}>처음부터 다시</Button>
        <Button size="sm" variant="line" onClick={() => setFailed(true)} disabled={failed || at >= labels.length}>지금 단계 실패시키기</Button>
      </div>
    </div>
  );
}
