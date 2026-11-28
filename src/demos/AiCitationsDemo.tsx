import { CitedText } from '../ui';

export default function AiCitationsDemo() {
  return (
    <div className="demo-md">
      <CitedText
        text="WCAG는 대비 4.5:1 이상을 권장해요[1]. 키보드만으로 모든 기능을 쓸 수 있어야 하고[2], 포커스는 항상 눈에 보여야 해요[2]."
        sources={[
          { id: 1, title: 'WCAG 2.2 — 1.4.3 Contrast (Minimum)', href: 'https://www.w3.org/TR/WCAG22/#contrast-minimum' },
          { id: 2, title: 'WCAG 2.2 — 2.1 Keyboard Accessible', href: 'https://www.w3.org/TR/WCAG22/#keyboard-accessible' },
        ]}
      />
    </div>
  );
}
