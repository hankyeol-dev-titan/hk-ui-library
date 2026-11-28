import { PinchZoom } from '../ui';

export default function GesturePinchDemo() {
  return (
    <div className="demo-md">
      <PinchZoom label="수강 일정 지도">
        <div className="demo-map">
          {Array.from({ length: 36 }, (_, i) => <i key={i} data-on={i % 7 === 0 || undefined} />)}
        </div>
      </PinchZoom>
      <p className="demo-note">두 손가락으로 벌리거나 Ctrl+휠, 아래 버튼으로 확대해요.</p>
    </div>
  );
}
