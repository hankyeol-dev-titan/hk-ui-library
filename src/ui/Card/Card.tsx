import { cx } from '../_shared/cx';
import type { CardBodyProps, CardFooterProps, CardLinkProps, CardMediaProps, CardProps } from '../../types/props/Card';
import './Card.css';

/** 카드 본체. 안쪽에 CardMedia, CardBody, CardFooter, CardLink를 조합한다. */
export function Card({ as = 'article', className, children }: CardProps) {
  const Tag = as;
  return <Tag className={cx('ui-card', className)}>{children}</Tag>;
}

export function CardMedia({ tone = 'mark', art, children }: CardMediaProps) {
  return (
    <div className="media" data-tone={tone} data-art={children ? undefined : art} aria-hidden={children ? undefined : true}>
      {children}
    </div>
  );
}

export function CardBody({ children }: CardBodyProps) {
  return <div className="body">{children}</div>;
}

export function CardFooter({ children }: CardFooterProps) {
  return <div className="foot">{children}</div>;
}

/**
 * 카드 전체를 누를 수 있게 만드는 링크.
 * 링크는 글자 영역만 차지하지만 ::after로 카드 전체로 넓혀서, 어디를 눌러도 이동한다.
 */
export function CardLink({ href, children, onClick, renderLink }: CardLinkProps) {
  if (renderLink) return <>{renderLink({ href, className: 'link', children, onClick })}</>;
  return (
    <a className="link" href={href} onClick={onClick}>
      {children}
    </a>
  );
}
