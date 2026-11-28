/** StreamingText: 컴포넌트 props 타입. */

export interface StreamingTextProps {
  /** 지금까지 도착한 텍스트. */
  text: string;
  streaming: boolean;
  onStop?: () => void;
  className?: string;
}
