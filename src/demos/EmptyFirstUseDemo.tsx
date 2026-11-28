import { Button, EmptyState } from '../ui';

export default function EmptyFirstUseDemo() {
  return (
    <EmptyState mark="＋" title="아직 저장한 강의가 없어요" actions={<Button variant="mark">강의 둘러보기</Button>}>
      마음에 드는 강의에 북마크를 누르면 여기에 모여요.
    </EmptyState>
  );
}
