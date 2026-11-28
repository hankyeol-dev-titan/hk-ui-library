import { useRef, useState } from 'react';
import { CommentThread, type CommentData } from '../ui';

const initial: CommentData[] = [
  { id: 'c1', author: '지우', time: '2시간 전', text: '3회차 실습 파일이 열리지 않아요. 저만 그런가요?', likes: 2 },
  {
    id: 'c2',
    author: '민준',
    time: '1시간 전',
    text: '압축을 풀고 index.html을 열면 됩니다. 폴더째 옮기면 경로가 깨져요.',
    likes: 5,
  },
  { id: 'c3', author: '서연', time: '30분 전', text: '해결됐습니다. 감사합니다!', likes: 0 },
];

export default function CommentDemo() {
  const [comments, setComments] = useState(initial);
  const nextId = useRef(4);

  return (
    <div className="demo-md">
      <CommentThread
        comments={comments}
        onSubmit={(text) =>
          setComments((list) => [
            ...list,
            { id: `c${nextId.current++}`, author: '나', time: '방금 전', text, likes: 0 },
          ])
        }
        onToggleLike={(id) =>
          setComments((list) =>
            list.map((c) => (c.id === id ? { ...c, liked: !c.liked, likes: c.likes + (c.liked ? -1 : 1) } : c)),
          )
        }
        onReply={() => undefined}
      />
    </div>
  );
}
