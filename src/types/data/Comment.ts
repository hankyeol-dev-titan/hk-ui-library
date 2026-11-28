/** Comment: 컴포넌트에 넘기는 데이터 타입. */

export interface CommentData {
  id: string;
  author: string;
  /** 표시용 시간. 예: "2시간 전" */
  time: string;
  text: string;
  likes: number;
  liked?: boolean;
}
