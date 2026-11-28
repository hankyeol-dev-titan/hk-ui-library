/** LongPress: 컴포넌트에 넘기는 데이터 타입. */

export interface LongPressAction {
  id: string;
  label: string;
  danger?: boolean;
  onSelect: () => void;
}
