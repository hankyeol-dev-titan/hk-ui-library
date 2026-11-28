import { useState } from 'react';
import { Button, Snackbar } from '../ui';

export default function SnackbarDemo() {
  const [items, setItems] = useState(['공지', '과제', '질문']);
  const [removed, setRemoved] = useState<string>();

  const remove = (name: string) => {
    setItems((l) => l.filter((i) => i !== name));
    setRemoved(name);
  };

  return (
    <div className="demo-snack">
      <ul className="demo-list">
        {items.map((i) => (
          <li key={i}>
            {i}
            <Button size="sm" variant="line" onClick={() => remove(i)}>삭제</Button>
          </li>
        ))}
      </ul>
      {items.length === 0 && <p className="demo-note">모두 지웠어요. 되돌리기를 눌러 보세요.</p>}
      <Snackbar
        open={removed !== undefined}
        position="absolute"
        message={`'${removed}'을(를) 삭제했어요`}
        actionLabel="되돌리기"
        onAction={() => removed && setItems((l) => [...l, removed])}
        onClose={() => setRemoved(undefined)}
      />
    </div>
  );
}
