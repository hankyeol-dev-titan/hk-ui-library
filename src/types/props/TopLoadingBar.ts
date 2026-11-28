/** TopLoadingBar: 컴포넌트 props 타입. */

export interface TopLoadingBarProps {
  /** true인 동안 끝을 모르는 진행을 보여 준다. false가 되면 100%까지 채우고 사라진다. */
  active: boolean;
  label?: string;
  position?: 'fixed' | 'absolute';
  className?: string;
}
