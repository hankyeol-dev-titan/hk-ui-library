import { cloneElement, useId, useState } from 'react';
import { cx } from '../_shared/cx';
import type { TooltipProps } from '../../types/props/Tooltip';
import './Tooltip.css';

/**
 * 마우스를 올리거나 포커스하면 짧은 설명을 보여 준다.
 * 표시와 위치는 CSS가 맡고, 이 컴포넌트는 aria-describedby 연결과 Esc 닫기를 맡는다.
 * 말풍선에는 버튼이나 링크 같은 조작 요소를 넣지 않는다.
 */
export function Tooltip({ content, placement = 'top', children, className }: TooltipProps) {
  const id = useId();
  // Esc로 말풍선만 닫을 수 있어야 한다. 포커스는 옮기지 않는다. (WCAG 1.4.13)
  const [dismissed, setDismissed] = useState(false);

  const trigger = cloneElement(children, {
    'aria-describedby': [children.props['aria-describedby'], id].filter(Boolean).join(' '),
  });

  return (
    <span
      className={cx('ui-tooltip', className)}
      data-placement={placement}
      data-dismissed={dismissed || undefined}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setDismissed(true);
      }}
      onMouseLeave={() => setDismissed(false)}
      onBlur={() => setDismissed(false)}
    >
      {trigger}
      <span role="tooltip" id={id} className="tip">
        {content}
      </span>
    </span>
  );
}
