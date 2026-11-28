/** CitedText: 컴포넌트 props 타입. */
import type { CitedSource } from '../data/CitedText';

export interface CitedTextProps {
  /** 본문. 근거가 있는 곳에 [1], [2] 처럼 번호를 적는다. */
  text: string;
  sources: CitedSource[];
  className?: string;
}
