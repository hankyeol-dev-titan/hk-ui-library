/** Accordion: 컴포넌트 props 타입. */
import type { AccordionItem } from '../data/Accordion';

export interface AccordionProps {
  items: AccordionItem[];
  /** true면 여러 항목을 동시에 펼칠 수 있다. 기본은 하나만 펼친다. */
  multiple?: boolean;
  /** 처음에 펼쳐 둘 항목의 id. */
  defaultOpen?: string[];
  className?: string;
}
