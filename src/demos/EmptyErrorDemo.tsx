import { useState } from 'react';
import { Button, EmptyState } from '../ui';

export default function EmptyErrorDemo() {
  const [tries, setTries] = useState(0);
  return (
    <EmptyState tone="bad" mark="!" title="불러오지 못했어요" actions={<Button loading={false} onClick={() => setTries((n) => n + 1)}>다시 시도</Button>}>
      우리 쪽에 문제가 생겼어요. 잠시 뒤에 다시 시도해 주세요.{tries > 0 && ` (${tries}번 시도했어요)`}
    </EmptyState>
  );
}
