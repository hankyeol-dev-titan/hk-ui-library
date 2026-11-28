import { BackButton, Button, useScreenStack } from '../ui';

type Screen = '목록' | '상세' | '리뷰';

export default function BackNavigationDemo() {
  const nav = useScreenStack<Screen>('목록');
  return (
    <div className="demo-phone">
      <header className="demo-bar">
        {nav.canGoBack && <BackButton onClick={nav.pop} />}
        <strong>{nav.current}</strong>
      </header>
      <div className="demo-pad demo-stack">
        <p className="demo-note">화면 깊이: {nav.stack.length}</p>
        {nav.current === '목록' && <Button onClick={() => nav.push('상세')}>강의 상세로</Button>}
        {nav.current === '상세' && <Button onClick={() => nav.push('리뷰')}>후기 보기</Button>}
      </div>
    </div>
  );
}
