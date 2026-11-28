import { useId, useRef, useState } from 'react';
import { cx } from '../_shared/cx';
import { Icon } from '../Icon/Icon';
import type { ChatInputProps } from '../../types/props/ChatInput';
import './ChatInput.css';

/** 파일을 붙일 수 있는 질문 입력창. 붙인 파일은 입력창 위에 칩으로 보이고 보내기 전에 뺄 수 있다. */
export function ChatInput({ onSend, placeholder = '메시지를 입력하세요', accept, disabled, className }: ChatInputProps) {
  const [text, setText] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const fieldId = useId();
  const canSend = !disabled && (text.trim() !== '' || files.length > 0);

  const send = () => {
    if (!canSend) return;
    onSend(text.trim(), files);
    setText('');
    setFiles([]);
  };

  return (
    <div className={cx('ui-chat-input', className)}>
      {files.length > 0 && (
        <ul className="files" aria-label="첨부한 파일">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`}>
              <span title={f.name}>{f.name}</span>
              <button type="button" aria-label={`${f.name} 빼기`} onClick={() => setFiles((list) => list.filter((_, j) => j !== i))}>
                <Icon name="close" size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="row">
        <input
          ref={fileRef}
          type="file"
          hidden
          multiple
          accept={accept}
          onChange={(e) => {
            const picked = Array.from(e.target.files ?? []);
            setFiles((list) => [...list, ...picked]);
            e.target.value = '';
          }}
        />
        <button type="button" className="attach" aria-label="파일 첨부" disabled={disabled} onClick={() => fileRef.current?.click()}>
          <Icon name="paperclip" />
        </button>
        <label htmlFor={fieldId} className="ui-sr-only">
          메시지
        </label>
        <textarea
          id={fieldId}
          rows={1}
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send();
            }
          }}
        />
        <button type="button" className="send" disabled={!canSend} onClick={send}>
          보내기
        </button>
      </div>
    </div>
  );
}
