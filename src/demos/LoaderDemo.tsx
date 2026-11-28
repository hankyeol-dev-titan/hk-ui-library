import { Loader, type LoaderVariant } from '../ui';

const list: Array<{ v: LoaderVariant; name: string; use: string }> = [
  { v: 'spinner', name: 'spinner', use: '짧은 대기' },
  { v: 'bars', name: 'bars', use: '데이터 불러오기' },
  { v: 'dots', name: 'dots', use: '입력 중' },
  { v: 'skeleton', name: 'skeleton', use: '레이아웃 미리보기' },
  { v: 'bar', name: 'bar', use: '끝을 모르는 처리' },
];

export default function LoaderDemo() {
  return (
    <div className="demo-loaders">
      {list.map((l) => (
        <figure key={l.v}>
          <div className="well"><Loader variant={l.v} label={`${l.use} 중`} /></div>
          <figcaption>{l.name}<small>{l.use}</small></figcaption>
        </figure>
      ))}
    </div>
  );
}
