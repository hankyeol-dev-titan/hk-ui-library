import { useState } from 'react';
import { Button, Modal } from '../ui';

export default function ModalDemo() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');

  return (
    <div className="demo-stack">
      <div className="demo-row">
        <Button variant="danger" onClick={() => setOpen(true)}>강의 삭제</Button>
        {result && <span className="demo-note" role="status">{result}</span>}
      </div>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="강의를 삭제할까요?"
        description="삭제하면 수강생 24명의 신청 내역도 함께 사라지며 되돌릴 수 없습니다."
        actions={
          <>
            <Button variant="line" onClick={() => { setOpen(false); setResult('취소했습니다.'); }}>취소</Button>
            <Button variant="danger-solid" onClick={() => { setOpen(false); setResult('삭제했습니다.'); }}>삭제</Button>
          </>
        }
      />
    </div>
  );
}
