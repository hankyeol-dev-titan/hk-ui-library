import { useState } from 'react';
import { Button, EmptyState, SearchField } from '../ui';

export default function EmptyNoResultsDemo() {
  const [q, setQ] = useState('리액트 네이티브 심화');
  return (
    <div className="demo-stack demo-md">
      <SearchField label="강의 검색" value={q} onChange={setQ} />
      {q ? (
        <EmptyState mark="?" title={`'${q}' 결과가 없어요`} actions={<Button variant="line" onClick={() => setQ('')}>검색어 지우기</Button>}>
          철자를 확인하거나 더 짧은 단어로 찾아 보세요. 예: 리액트
        </EmptyState>
      ) : (
        <p className="demo-note">검색어를 입력하세요.</p>
      )}
    </div>
  );
}
