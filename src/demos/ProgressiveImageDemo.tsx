import { useState } from 'react';
import { Button, ProgressiveImage } from '../ui';

// 실제 이미지 대신 SVG 데이터 주소를 늦게 넘겨서 "도착하는 순간"을 보여 준다
const svg = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240"><rect width="400" height="240" fill="#f1f1f1"/><circle cx="130" cy="120" r="70" fill="#ffd400"/><rect x="210" y="60" width="130" height="120" fill="#0e0e0e"/></svg>',
)}`;

export default function ProgressiveImageDemo() {
  const [src, setSrc] = useState<string>();
  const load = () => {
    setSrc(undefined);
    window.setTimeout(() => setSrc(svg), 1500);
  };
  return (
    <div className="demo-stack demo-md">
      <ProgressiveImage src={src} alt="노란 원과 검은 사각형" placeholder="linear-gradient(135deg, #ffd400 30%, #0e0e0e 30%)" height={220} />
      <Button size="sm" variant="line" onClick={load}>이미지 불러오기</Button>
    </div>
  );
}
