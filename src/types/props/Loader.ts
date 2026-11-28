/** Loader: 컴포넌트 props 타입. */

export type LoaderVariant = 'spinner' | 'bars' | 'dots' | 'skeleton' | 'bar';

export interface LoaderProps {
  /**
   * spinner  짧은 대기, 자리를 차지하지 않는 곳
   * bars     데이터 불러오기
   * dots     상대가 입력 중일 때
   * skeleton 곧 들어올 내용의 모양을 미리 보여 줄 때
   * bar      끝을 알 수 없는 업로드나 처리
   */
  variant?: LoaderVariant;
  /** 스크린리더가 읽어 줄 상태. 예: "목록을 불러오는 중" */
  label: string;
  className?: string;
}
