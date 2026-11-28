import { useState } from 'react';
import { Button, EmptyState } from '../ui';

export default function EmptyOfflineDemo() {
  const [retrying, setRetrying] = useState(false);
  const retry = () => {
    setRetrying(true);
    window.setTimeout(() => setRetrying(false), 1200);
  };
  return (
    <EmptyState mark="—" title="인터넷에 연결되어 있지 않아요" actions={<Button loading={retrying} onClick={retry}>다시 시도</Button>}>
      저장해 둔 강의는 계속 볼 수 있어요. 연결이 돌아오면 진행 상황이 자동으로 동기화돼요.
    </EmptyState>
  );
}
