import { useState } from 'react';
import { EditablePrompt } from '../ui';

export default function AiEditPromptDemo() {
  const [text, setText] = useState('접근성 강의 추천해 줘');
  const [version, setVersion] = useState(1);
  return (
    <div className="demo-stack demo-md">
      <EditablePrompt text={text} onResubmit={(t) => { setText(t); setVersion((v) => v + 1); }} />
      <p className="demo-note">질문 {version}번째 버전으로 답변을 다시 만들었어요.</p>
    </div>
  );
}
