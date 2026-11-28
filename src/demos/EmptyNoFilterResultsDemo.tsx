import { useState } from 'react';
import { Button, EmptyState, Tag } from '../ui';

const initial = ['프론트엔드', '무료', '입문', '이번 주 개강'];

export default function EmptyNoFilterResultsDemo() {
  const [filters, setFilters] = useState(initial);
  return (
    <div className="demo-stack demo-md">
      <div className="demo-row">
        {filters.map((f) => (
          <Tag key={f} onRemove={() => setFilters((l) => l.filter((x) => x !== f))} removeLabel={`${f} 조건 빼기`}>{f}</Tag>
        ))}
      </div>
      {filters.length >= 3 ? (
        <EmptyState mark="0" title="조건에 맞는 강의가 0개예요" actions={<Button variant="line" onClick={() => setFilters([])}>조건 모두 풀기</Button>}>
          조건을 하나씩 빼 보세요. ‘{filters[filters.length - 1]}’를 빼면 결과가 나올 수 있어요.
        </EmptyState>
      ) : (
        <p className="demo-note">조건 {filters.length}개로 12개의 강의를 찾았어요.</p>
      )}
      {filters.length < 3 && <Button size="sm" variant="line" onClick={() => setFilters(initial)}>처음 조건으로</Button>}
    </div>
  );
}
