/** SearchField: 컴포넌트 props 타입. */

export interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  /** 스크린리더가 읽어 줄 이름. 화면에는 보이지 않는다. */
  label?: string;
  placeholder?: string;
  /** 이 키를 누르면 어디서든 검색창으로 포커스가 온다. 비어 있을 때 키 안내도 보인다. */
  shortcut?: string;
  /** 검색 결과 목록의 id. 입력과 결과를 연결한다. */
  controls?: string;
  className?: string;
}

export interface HighlightProps {
  /** 원문. */
  text: string;
  /** 강조할 검색어. 대소문자를 가리지 않는다. */
  term: string;
}
