import { useState } from 'react';
import { Button, Icon } from '../ui';

export default function ButtonDemo() {
  const [phase, setPhase] = useState<'idle' | 'saving' | 'saved'>('idle');

  const save = () => {
    setPhase('saving');
    setTimeout(() => {
      setPhase('saved');
      setTimeout(() => setPhase('idle'), 1200);
    }, 1400);
  };

  return (
    <div className="demo-stack">
      <div className="demo-row">
        <Button>저장</Button>
        <Button variant="mark">강의 등록</Button>
        <Button variant="line">취소</Button>
        <Button variant="text">더 보기</Button>
        <Button variant="danger">삭제</Button>
      </div>
      <div className="demo-row">
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
        <Button disabled>비활성</Button>
      </div>
      <div className="demo-row">
        <Button variant="line" iconOnly aria-label="추가">
          <Icon name="plus" />
        </Button>
        <Button loading={phase === 'saving'} onClick={save}>
          {phase === 'saving' ? '저장 중…' : phase === 'saved' ? '저장됨' : '변경사항 저장'}
        </Button>
      </div>
    </div>
  );
}
