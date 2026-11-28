import { StickyHeader } from '../ui';

export default function StickyHeaderDemo() {
  return (
    <div className="demo-scroll">
      <StickyHeader>
        <strong>강의 목록</strong>
      </StickyHeader>
      {Array.from({ length: 20 }, (_, i) => (
        <p key={i} className="demo-pad">{i + 1}번째 내용입니다. 스크롤하면 위의 헤더가 그림자와 함께 고정돼요.</p>
      ))}
    </div>
  );
}
