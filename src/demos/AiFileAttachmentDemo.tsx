import { useState } from 'react';
import { ChatInput } from '../ui';

export default function AiFileAttachmentDemo() {
  const [sent, setSent] = useState<string[]>([]);
  return (
    <div className="demo-stack demo-md">
      <ul className="demo-plain">
        {sent.map((s, i) => <li key={i} className="demo-bubble">{s}</li>)}
      </ul>
      <ChatInput
        onSend={(text, files) => setSent((l) => [...l, [text, ...files.map((f) => `첨부: ${f.name}`)].filter(Boolean).join(' · ')])}
      />
    </div>
  );
}
