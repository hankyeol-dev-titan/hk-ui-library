import { ZoomTransition } from '../ui';

const items = [
  { id: 'a', title: '접근성', tone: 'mark' as const, detail: '키보드와 스크린리더로 쓸 수 있는 UI를 만드는 6주 과정이에요.' },
  { id: 'b', title: '디자인 시스템', tone: 'ink' as const, detail: '토큰과 컴포넌트로 일관된 화면을 만드는 8주 과정이에요.' },
  { id: 'c', title: '웹 성능', tone: 'wash' as const, detail: '측정하고 줄이는 방법을 배우는 4주 과정이에요.' },
  { id: 'd', title: 'CSS 레이아웃', tone: 'wash' as const, detail: 'grid와 container query를 다루는 5주 과정이에요.' },
];

export default function MotionZoomTransitionDemo() {
  return (
    <div className="demo-md demo-zoom-stage">
      <ZoomTransition label="강의" items={items} />
    </div>
  );
}
