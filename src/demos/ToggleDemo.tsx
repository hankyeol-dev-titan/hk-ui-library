import { useState } from 'react';
import { Toggle } from '../ui';

export default function ToggleDemo() {
  const [push, setPush] = useState(true);

  return (
    <div className="demo-md demo-rows" style={{ padding: 0 }}>
      <div className="demo-stack" style={{ padding: 16 }}>
        <Toggle label="푸시 알림" description="개강·과제 소식을 받습니다." checked={push} onChange={setPush} />
        <Toggle label="마케팅 수신" defaultChecked={false} onLabel="수신" offLabel="거부" />
        <Toggle label="자동 갱신" checked disabled />
      </div>
    </div>
  );
}
