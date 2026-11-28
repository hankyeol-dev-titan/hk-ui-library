/** Form: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';

/** Field가 컨트롤에 넘겨 주는 값. 컨트롤은 이 값으로 라벨, 도움말, 오류를 연결한다. */
export interface FieldControlProps {
  id: string;
  labelId: string;
  /** aria-describedby에 그대로 넣는다. */
  describedBy?: string;
  invalid: boolean;
}

export interface FieldProps {
  label: ReactNode;
  /** 입력 방법이나 조건을 알려 주는 보조 문구. 오류가 있으면 오류가 대신 보인다. */
  help?: ReactNode;
  /** 오류 문구. 무엇이 잘못됐고 어떻게 고치는지 적는다. */
  error?: string;
  /** 오른쪽 끝에 붙는 보조 정보. 예: 글자 수 */
  counter?: ReactNode;
  className?: string;
  children: (control: FieldControlProps) => ReactNode;
}
