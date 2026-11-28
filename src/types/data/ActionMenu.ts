/** ActionMenu: 컴포넌트에 넘기는 데이터 타입. */

export interface ActionMenuItem {
  id: string;
  label: string;
  onSelect: () => void;
  /** 삭제처럼 되돌리기 어려운 동작. 빨간색으로 보인다. */
  danger?: boolean;
  /** 단축키 안내. 예: "F2" */
  shortcut?: string;
}
