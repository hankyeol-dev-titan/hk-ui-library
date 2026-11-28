import { useState } from 'react';
import { SwipeRow } from '../ui';

export default function GestureSwipeToDeleteDemo() {
  const [items, setItems] = useState(['공지 확인', '과제 제출', '후기 작성', '복습 퀴즈']);
  return (
    <div className="demo-md">
      {items.map((i) => (
        <SwipeRow key={i} onDelete={() => setItems((l) => l.filter((x) => x !== i))}>
          <div className="demo-pad">{i}</div>
        </SwipeRow>
      ))}
      {items.length === 0 && <p className="demo-note">모두 지웠어요. 페이지를 새로고침하면 돌아와요.</p>}
      <p className="demo-note">왼쪽으로 밀면 삭제 버튼이 나와요. 키보드는 Tab으로 삭제 버튼에 닿아요.</p>
    </div>
  );
}
