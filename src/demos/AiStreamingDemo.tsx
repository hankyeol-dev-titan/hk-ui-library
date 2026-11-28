import { Button, StreamingText, useStreamingText } from '../ui';

const full = '답변은 다 만들어진 뒤에 한 번에 나타나지 않고, 만들어지는 대로 이어 붙어요. 사용자는 앞부분부터 읽기 시작할 수 있고, 원하는 답이 아니라면 중간에 멈출 수 있어요.';

export default function AiStreamingDemo() {
  const s = useStreamingText(full, { charsPerTick: 1, interval: 35 });
  return (
    <div className="demo-stack demo-md">
      <StreamingText text={s.text} streaming={s.streaming} onStop={s.stop} />
      {!s.streaming && <Button size="sm" variant="line" onClick={s.restart}>다시 재생</Button>}
    </div>
  );
}
