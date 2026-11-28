import { SwipeView } from '../ui';

const cards = ['온보딩 1: 강의 찾기', '온보딩 2: 학습 기록', '온보딩 3: 후기 남기기'];

export default function GestureSwipeDemo() {
  return (
    <div className="demo-md">
      <SwipeView label="시작 안내">
        {cards.map((c) => (
          <div key={c} className="demo-slide-fill">{c}</div>
        ))}
      </SwipeView>
    </div>
  );
}
