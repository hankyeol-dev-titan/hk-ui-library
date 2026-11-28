import { useRef, useState } from 'react';
import { Button, Feed, type FeedItem } from '../ui';

const initial: FeedItem[] = [
  { id: 'f1', kind: 'add', content: <><b>김하늘</b> 강사를 등록했습니다</>, time: '12분 전' },
  { id: 'f2', kind: 'edit', content: <><b>접근성 입문</b> 정원을 30명으로 변경</>, time: '1시간 전' },
  { id: 'f3', kind: 'delete', content: <><b>11월 특강</b>을 삭제했습니다</>, time: '어제' },
];

export default function FeedDemo() {
  const [items, setItems] = useState(initial);
  const [fresh, setFresh] = useState<string>();
  const n = useRef(4);

  const add = () => {
    const id = `f${n.current++}`;
    setItems((list) => [{ id, kind: 'add', content: <>새 수강 신청 #{n.current - 1}</>, time: '방금' }, ...list]);
    setFresh(id);
  };

  return (
    <div className="demo-md">
      <Feed title="최근 활동" items={items} freshId={fresh} action={<Button size="sm" variant="line" onClick={add}>활동 추가</Button>} />
    </div>
  );
}
