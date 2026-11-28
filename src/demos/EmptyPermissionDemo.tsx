import { useState } from 'react';
import { Button, EmptyState } from '../ui';

export default function EmptyPermissionDemo() {
  const [granted, setGranted] = useState(false);
  return granted ? (
    <EmptyState mark="✓" title="알림이 켜졌어요">마감 하루 전에 알려 드릴게요.</EmptyState>
  ) : (
    <EmptyState
      mark="!"
      title="알림 권한이 필요해요"
      actions={
        <>
          <Button variant="mark" onClick={() => setGranted(true)}>알림 켜기</Button>
          <Button variant="text">나중에</Button>
        </>
      }
    >
      과제 마감을 놓치지 않게 하루 전에 한 번만 알려 드려요. 언제든 끌 수 있어요.
    </EmptyState>
  );
}
