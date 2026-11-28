import { Carousel } from '../ui';

const slides = [
  { date: '10월 24일', title: '접근성 입문', text: '키보드와 스크린리더', tone: 'mark' },
  { date: '11월 7일', title: '디자인 시스템', text: '토큰과 컴포넌트', tone: 'ink' },
  { date: '11월 14일', title: '웹 성능', text: '측정하고 줄이기', tone: 'paper' },
  { date: '11월 28일', title: 'CSS 레이아웃', text: 'grid와 container query', tone: 'wash' },
] as const;

export default function CarouselDemo() {
  return (
    <div className="demo-lg">
      <Carousel label="이번 달 강의">
        {slides.map((s) => (
          <article key={s.title} className="demo-slide" data-tone={s.tone}>
            <span className="date">{s.date}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </article>
        ))}
      </Carousel>
    </div>
  );
}
