import { useCallback, useEffect, useRef, useState } from 'react';
import { cx } from '../_shared/cx';
import type { StreamingOptions, StreamingState } from '../../types/hooks/StreamingText';
import type { StreamingTextProps } from '../../types/props/StreamingText';
import './StreamingText.css';

/**
 * 전체 문장을 글자 단위로 이어 붙이는 훅. 실제 서비스에서는 서버가 보내오는 조각을 state에 이어 붙이면 되고,
 * 이 훅은 데모와 로컬 연출용이다.
 */
export function useStreamingText(full: string, { charsPerTick = 2, interval = 30, autoStart = true }: StreamingOptions = {}): StreamingState {
  const [length, setLength] = useState(autoStart ? 0 : full.length);
  const [streaming, setStreaming] = useState(autoStart);
  const timer = useRef<number>(undefined);

  const clear = () => window.clearInterval(timer.current);

  const restart = useCallback(() => {
    setLength(0);
    setStreaming(true);
  }, []);
  const stop = useCallback(() => setStreaming(false), []);

  useEffect(() => {
    if (!streaming) return;
    timer.current = window.setInterval(() => {
      setLength((n) => {
        const next = Math.min(full.length, n + charsPerTick);
        if (next >= full.length) setStreaming(false);
        return next;
      });
    }, interval);
    return clear;
  }, [streaming, full, charsPerTick, interval]);

  return { text: full.slice(0, length), streaming, stop, restart };
}

/** 만들어지는 중인 답변. 끝에 깜박이는 커서를 붙이고, 진행 중에만 멈춤 버튼을 보여 준다. */
export function StreamingText({ text, streaming, onStop, className }: StreamingTextProps) {
  return (
    <div className={cx('ui-streaming', className)} data-streaming={streaming || undefined}>
      <p aria-live="polite" aria-busy={streaming}>
        {text}
        {streaming && <span className="cursor" aria-hidden="true" />}
      </p>
      {streaming && onStop && (
        <button type="button" className="stop" onClick={onStop}>
          <i aria-hidden="true" />
          답변 멈추기
        </button>
      )}
    </div>
  );
}
