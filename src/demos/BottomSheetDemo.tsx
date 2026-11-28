import { useState } from 'react';
import { BottomSheet, Button, SheetAction } from '../ui';

export default function BottomSheetDemo() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState('');
  const pick = (name: string) => {
    setLast(name);
    setOpen(false);
  };
  return (
    <div className="demo-stage-rel">
      <Button onClick={() => setOpen(true)}>공유 옵션 열기</Button>
      {last && <p className="demo-note">마지막 선택: {last}</p>}
      <BottomSheet open={open} onClose={() => setOpen(false)} title="공유하기" position="absolute">
        <SheetAction onClick={() => pick('링크 복사')}>링크 복사</SheetAction>
        <SheetAction onClick={() => pick('이메일로 보내기')}>이메일로 보내기</SheetAction>
        <SheetAction danger onClick={() => pick('공유 중지')}>공유 중지</SheetAction>
      </BottomSheet>
    </div>
  );
}
