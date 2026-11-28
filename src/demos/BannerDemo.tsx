import { useState } from 'react';
import { Banner, Button } from '../ui';

export default function BannerDemo() {
  const [closed, setClosed] = useState(false);
  return (
    <div className="demo-stack demo-md">
      {!closed && (
        <Banner tone="info" onClose={() => setClosed(true)}>
          11월 28일 새벽 2시부터 3시까지 점검이 있어요.
        </Banner>
      )}
      <Banner tone="warn" action={<Button size="sm" variant="line">확인하기</Button>}>
        결제 수단이 곧 만료돼요.
      </Banner>
      <Banner tone="bad" action={<Button size="sm" variant="line">다시 연결</Button>}>
        계정 연결이 끊어졌어요.
      </Banner>
      {closed && <Button size="sm" variant="text" onClick={() => setClosed(false)}>안내 다시 보기</Button>}
    </div>
  );
}
