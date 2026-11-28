import { useState } from 'react';
import { RangeSlider, Slider } from '../ui';

const won = (n: number) => `${n.toLocaleString()}원`;

export default function SliderControlsDemo() {
  const [price, setPrice] = useState<[number, number]>([100000, 300000]);
  const [vol, setVol] = useState(60);

  return (
    <div className="demo-md demo-panel">
      <RangeSlider label="수강료 범위" min={0} max={500000} step={10000} value={price} onChange={setPrice} format={won} minGap={20000} />
      <Slider label="재생 속도" min={50} max={200} step={25} value={vol} onChange={setVol} format={(v) => `${v / 100}x`} />
    </div>
  );
}
