import { cx } from '../_shared/cx';
import type { AgentStepStatus } from '../../types/data/AgentSteps';
import type { AgentStepsProps } from '../../types/props/AgentSteps';
import './AgentSteps.css';

const statusText: Record<AgentStepStatus, string> = { done: '완료', running: '진행 중', pending: '대기', error: '실패' };
const glyph: Record<AgentStepStatus, string> = { done: '✓', running: '', pending: '', error: '!' };

/** AI가 여러 단계로 일할 때 단계별 상태를 모양(체크, 회전, 빈 칸, 느낌표)으로 구분해 보여 준다. */
export function AgentSteps({ steps, label = '진행 단계', className }: AgentStepsProps) {
  return (
    <ol className={cx('ui-agent', className)} aria-label={label}>
      {steps.map((s) => (
        <li key={s.id} data-status={s.status} aria-current={s.status === 'running' ? 'step' : undefined}>
          <span className="ico" aria-hidden="true">
            {glyph[s.status]}
          </span>
          <div>
            <b>{s.label}</b>
            <span className="ui-sr-only">, {statusText[s.status]}</span>
            {s.detail && <small>{s.detail}</small>}
          </div>
        </li>
      ))}
    </ol>
  );
}
