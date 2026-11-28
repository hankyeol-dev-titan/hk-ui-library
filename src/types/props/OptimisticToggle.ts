/** OptimisticToggle: 컴포넌트 props 타입. */

export interface OptimisticToggleProps {
  /** 서버가 확정한 현재 값. */
  pressed: boolean;
  count: number;
  /**
   * 서버에 저장하는 함수. 성공하면 부모가 pressed/count 를 새 값으로 바꾼다.
   * 실패(throw)하면 화면이 자동으로 원래대로 돌아가고 onError 가 호출된다.
   */
  onToggle: (next: boolean) => Promise<void>;
  onError?: (error: unknown) => void;
  label: string;
  className?: string;
}
