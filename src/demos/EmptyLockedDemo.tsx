import { EmptyState, Icon, ProgressBar } from '../ui';

export default function EmptyLockedDemo() {
  return (
    <div className="demo-stack demo-md">
      <EmptyState mark={<Icon name="lock" size={30} />} title="후기 작성은 아직 열리지 않았어요">
        강의를 70% 이상 들으면 후기를 남길 수 있어요.
      </EmptyState>
      <ProgressBar value={45} max={70} label="후기 작성까지" />
    </div>
  );
}
