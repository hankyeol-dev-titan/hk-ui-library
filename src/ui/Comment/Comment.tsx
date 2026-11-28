import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { cx } from '../_shared/cx';
import type { CommentThreadProps } from '../../types/props/Comment';
import './Comment.css';

export function CommentThread({
  comments,
  onSubmit,
  onToggleLike,
  onReply,
  title = '댓글',
  placeholder = '의견을 남겨 주세요',
  submitLabel = '등록',
  className,
}: CommentThreadProps) {
  const [text, setText] = useState('');
  const [freshId, setFreshId] = useState<string | null>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const previousCount = useRef(comments.length);
  const textareaId = useId();

  // 댓글이 늘면 맨 아래로 스크롤하고, 새 댓글을 잠깐 강조한다
  useEffect(() => {
    if (comments.length > previousCount.current) {
      setFreshId(comments[comments.length - 1]?.id ?? null);
      list.current?.scrollTo({ top: list.current.scrollHeight });
    }
    previousCount.current = comments.length;
  }, [comments]);

  const submit = () => {
    const value = text.trim();
    if (!value) {
      textarea.current?.focus();
      return;
    }
    onSubmit(value);
    setText('');
  };

  const onFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    submit();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <section className={cx('ui-comment', className)} aria-label={title}>
      <h3 className="title">
        {title} <span className="count">{comments.length}</span>
      </h3>

      <ol ref={list} className="list">
        {comments.map((c) => (
          <li key={c.id} className="item" data-fresh={c.id === freshId || undefined}>
            <span className="avatar" aria-hidden="true">
              {c.author.charAt(0)}
            </span>
            <div className="content">
              <p className="who">
                <b>{c.author}</b>
                <time>{c.time}</time>
              </p>
              <p className="text">{c.text}</p>
              <div className="actions">
                <button
                  type="button"
                  className="like"
                  aria-pressed={Boolean(c.liked)}
                  onClick={() => onToggleLike?.(c.id)}
                >
                  좋아요 <span>{c.likes}</span>
                </button>
                {onReply && (
                  <button type="button" onClick={() => onReply(c.id)}>
                    답글
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <form className="form" onSubmit={onFormSubmit}>
        <label className="ui-sr-only" htmlFor={textareaId}>
          댓글 입력
        </label>
        <textarea
          ref={textarea}
          id={textareaId}
          rows={2}
          value={text}
          placeholder={placeholder}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <button type="submit" className="send">
          {submitLabel}
        </button>
      </form>
    </section>
  );
}
