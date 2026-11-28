import { Button, EmptyState } from '../ui';

export default function EmptyAllDoneDemo() {
  return (
    <EmptyState mark="✓" title="오늘 할 일을 모두 끝냈어요" actions={<Button variant="line">내일 일정 보기</Button>}>
      이번 주에 7개를 완료했어요. 잠깐 쉬어도 좋아요.
    </EmptyState>
  );
}
