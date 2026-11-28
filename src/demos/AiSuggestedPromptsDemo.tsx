import { useState } from 'react';
import { SuggestedPrompts } from '../ui';

const prompts = ['이번 주 일정 요약해 줘', '질문에 답변 초안 써 줘', '수강 후기를 세 줄로 줄여 줘', '다음 강의 추천해 줘'];

export default function AiSuggestedPromptsDemo() {
  const [asked, setAsked] = useState<string>();
  return (
    <div className="demo-stack demo-md">
      {asked ? (
        <p className="demo-bubble">{asked}</p>
      ) : (
        <>
          <p className="demo-note">무엇이든 물어보세요.</p>
          <SuggestedPrompts prompts={prompts} onPick={setAsked} />
        </>
      )}
    </div>
  );
}
