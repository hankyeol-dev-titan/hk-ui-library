/** Tag: 컴포넌트 props 타입. */
import type { ReactNode } from 'react';
import type { TagFilterOption } from '../data/Tag';

export interface TagProps {
  /** 상태를 나타낼 때 쓰는 색. default는 중립. */
  tone?: 'default' | 'ok' | 'warn' | 'bad';
  /** true면 앞에 모양 표시가 붙어서, 색을 구분하지 못해도 상태를 알 수 있다. */
  status?: boolean;
  /** 넘기면 삭제 버튼이 생긴다. */
  onRemove?: () => void;
  removeLabel?: string;
  children: ReactNode;
  className?: string;
}

export interface TagInputProps {
  value: string[];
  onChange: (next: string[]) => void;
  label: string;
  placeholder?: string;
  /** 태그를 최대 몇 개까지 둘 수 있는지. */
  max?: number;
  maxLength?: number;
  className?: string;
}

export interface TagFilterProps {
  options: TagFilterOption[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  className?: string;
}
