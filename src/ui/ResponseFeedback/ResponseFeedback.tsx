import { useState } from 'react';
import { cx } from '../_shared/cx';
import { Icon } from '../Icon/Icon';
import type { Rating } from '../../types/data/ResponseFeedback';
import type { ResponseFeedbackProps } from '../../types/props/ResponseFeedback';
import './ResponseFeedback.css';

const defaultReasons = ['사실과 달라요', '요청과 맞지 않아요', '너무 길거나 짧아요', '기타'];

/** 엄지로 평가한 뒤 싫어요일 때만 이유를 한 번 더 묻는다. 좋아요에는 추가 질문을 달지 않는다. */
export function ResponseFeedback({ onSubmit, reasons = defaultReasons, className }: ResponseFeedbackProps) {
  const [rating, setRating] = useState<Rating>();
  const [done, setDone] = useState(false);

  const pick = (r: Rating) => {
    setRating(r);
    if (r === 'up') {
      setDone(true);
      onSubmit('up');
    }
  };
  const finish = (reason?: string) => {
    setDone(true);
    onSubmit('down', reason);
  };

  return (
    <div className={cx('ui-feedback', className)}>
      <div className="thumbs" role="group" aria-label="답변 평가">
        <button type="button" aria-label="도움이 됐어요" aria-pressed={rating === 'up'} disabled={done} onClick={() => pick('up')}>
          <Icon name="thumb-up" size={18} />
        </button>
        <button type="button" aria-label="도움이 안 됐어요" aria-pressed={rating === 'down'} disabled={done} onClick={() => pick('down')}>
          <Icon name="thumb-down" size={18} />
        </button>
      </div>
      {rating === 'down' && !done && (
        <div className="reasons" role="group" aria-label="이유 선택">
          <span>어떤 점이 아쉬웠나요?</span>
          {reasons.map((r) => (
            <button key={r} type="button" onClick={() => finish(r)}>
              {r}
            </button>
          ))}
          <button type="button" className="skip" onClick={() => finish()}>
            건너뛰기
          </button>
        </div>
      )}
      {done && (
        <p className="thanks" role="status">
          의견 고마워요
        </p>
      )}
    </div>
  );
}
