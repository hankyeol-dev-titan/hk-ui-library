/** AgentSteps: 컴포넌트 props 타입. */
import type { AgentStep } from '../data/AgentSteps';

export interface AgentStepsProps {
  steps: AgentStep[];
  label?: string;
  className?: string;
}
