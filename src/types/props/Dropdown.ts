/** Dropdown: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';
import type { DropdownOption } from '../data/Dropdown';

export interface DropdownProps {
  label: ReactNode;
  options: DropdownOption[];
  /** 넘기면 제어 모드. 선택이 없는 상태는 null로 표현한다. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  placeholder?: string;
  help?: ReactNode;
  error?: string;
  /** useForm이 오류 칸으로 포커스를 옮길 때 찾는 이름. */
  name?: string;
  className?: string;
}
