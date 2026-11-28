import { useId, useState } from 'react';
import { cx } from '../_shared/cx';
import type { EditablePromptProps } from '../../types/props/EditablePrompt';
import './EditablePrompt.css';

/** 이미 보낸 질문을 그 자리에서 고쳐 다시 보낼 수 있게 한다. */
export function EditablePrompt({ text, onResubmit, className }: EditablePromptProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(text);
  const fieldId = useId();

  const open = () => {
    setDraft(text);
    setEditing(true);
  };
  const submit = () => {
    const next = draft.trim();
    if (next && next !== text) onResubmit(next);
    setEditing(false);
  };

  return (
    <div className={cx('ui-edit-prompt', className)} data-editing={editing || undefined}>
      {editing ? (
        <>
          <label htmlFor={fieldId} className="ui-sr-only">
            질문 수정
          </label>
          <textarea
            id={fieldId}
            value={draft}
            rows={3}
            autoFocus
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setEditing(false);
              else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit();
            }}
          />
          <div className="actions">
            <button type="button" onClick={() => setEditing(false)}>
              취소
            </button>
            <button type="button" className="primary" disabled={!draft.trim() || draft.trim() === text} onClick={submit}>
              다시 보내기
            </button>
          </div>
        </>
      ) : (
        <>
          <p>{text}</p>
          <button type="button" className="edit" onClick={open}>
            수정
          </button>
        </>
      )}
    </div>
  );
}
