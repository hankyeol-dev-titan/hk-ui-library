import { cx } from '../_shared/cx';
import type { SuggestedPromptsProps } from '../../types/props/SuggestedPrompts';
import './SuggestedPrompts.css';

/** 빈 대화창에서 무엇을 물어볼 수 있는지 예시 질문을 칩으로 보여 준다. */
export function SuggestedPrompts({ prompts, onPick, label = '이런 걸 물어볼 수 있어요', className }: SuggestedPromptsProps) {
  return (
    <div className={cx('ui-prompts', className)} role="group" aria-label={label}>
      {prompts.map((p) => (
        <button key={p} type="button" onClick={() => onPick(p)}>
          {p}
        </button>
      ))}
    </div>
  );
}
