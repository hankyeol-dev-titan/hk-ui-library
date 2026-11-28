/** TopTabs: 컴포넌트에 넘기는 데이터 타입. */

export interface TopTabItem {
  id: string;
  label: string;
  /** 항목 수 같은 보조 숫자. */
  count?: number;
}
