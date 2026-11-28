import { Breadcrumb } from '../ui';

export default function BreadcrumbDemo() {
  return (
    <div className="demo-stack">
      <Breadcrumb
        items={[
          { label: '홈', href: '#breadcrumb' },
          { label: '강의', href: '#breadcrumb' },
          { label: '프론트엔드', href: '#breadcrumb' },
          { label: '접근성 입문', href: '#breadcrumb' },
          { label: '3회차 · 키보드 탐색' },
        ]}
      />
      <p className="demo-note">경로가 길면 가운데를 줄이고, … 를 눌러 펼칩니다.</p>
    </div>
  );
}
