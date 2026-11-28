/** SegmentedControl: 컴포넌트 props 타입. */
import type { SegmentedOption } from '../data/SegmentedControl';

export interface SegmentedControlProps {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** 스크린리더가 읽어 줄 그룹 이름. 예: "여정" */
  label: string;
  className?: string;
}
