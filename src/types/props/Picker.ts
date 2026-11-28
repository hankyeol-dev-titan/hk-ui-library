/** Picker: 컴포넌트 props 타입. */

export interface DatePickerProps {
  value: Date | null;
  onChange: (date: Date) => void;
  /** 이 날짜보다 앞은 고를 수 없다. 기본은 오늘, null이면 제한이 없다. */
  minDate?: Date | null;
  /** 값이 없을 때 처음 보여 줄 달. */
  defaultMonth?: Date;
  className?: string;
}

export interface TimeSlotsProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  legend?: string;
  className?: string;
}
