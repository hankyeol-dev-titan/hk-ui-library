import { Card, CardBody, CardFooter, CardLink, CardMedia, Tag } from '../ui';

export default function CardDemo() {
  return (
    <div className="demo-cards">
      <Card>
        <CardMedia tone="mark" art="circle-square" />
        <CardBody>
          <div>
            <Tag>프론트엔드</Tag>
          </div>
          <h3>접근성 입문: 키보드로 끝까지</h3>
          <p>10월 24일 개강 · 주 2회 · 6주</p>
          <CardFooter>
            <strong>189,000원</strong>
            <CardLink href="#card">자세히 보기</CardLink>
          </CardFooter>
        </CardBody>
      </Card>

      <Card>
        <CardMedia tone="ink" art="square-circle" />
        <CardBody>
          <div>
            <Tag>디자인 시스템</Tag>
          </div>
          <h3>토큰으로 만드는 일관된 UI</h3>
          <p>11월 7일 개강 · 주 1회 · 8주</p>
          <CardFooter>
            <strong>228,000원</strong>
            <CardLink href="#card">자세히 보기</CardLink>
          </CardFooter>
        </CardBody>
      </Card>
    </div>
  );
}
