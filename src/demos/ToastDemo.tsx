import { Button, useToast } from '../ui';

export default function ToastDemo() {
  const toast = useToast();
  return (
    <div className="demo-row">
      <Button onClick={() => toast.push({ kind: 'ok', message: '저장했어요' })}>저장</Button>
      <Button variant="line" onClick={() => toast.push({ kind: 'warn', message: '네트워크가 느려요' })}>주의</Button>
      <Button variant="line" onClick={() => toast.push({ kind: 'bad', message: '저장하지 못했어요' })}>오류</Button>
    </div>
  );
}
