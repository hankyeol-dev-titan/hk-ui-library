/** AgentSteps: 컴포넌트에 넘기는 데이터 타입. */

export type AgentStepStatus = 'done' | 'running' | 'pending' | 'error';

export interface AgentStep {
  id: string;
  label: string;
  status: AgentStepStatus;
  /** 단계 아래에 붙는 짧은 설명. 예: "파일 12개 읽음" */
  detail?: string;
}
