import { useState } from 'react';
import { Tag, TagFilter, TagInput } from '../ui';

export default function TagDemo() {
  const [tags, setTags] = useState(['react', 'css']);
  const [filter, setFilter] = useState('all');

  return (
    <div className="demo-md demo-stack">
      <div className="demo-row">
        <Tag>기본</Tag>
        <Tag tone="ok" status>모집 중</Tag>
        <Tag tone="warn" status>마감 임박</Tag>
        <Tag tone="bad" status>종료</Tag>
      </div>
      <TagInput label="강의 태그" value={tags} onChange={setTags} max={5} placeholder="입력 후 Enter" />
      <TagFilter
        label="분야 필터"
        value={filter}
        onChange={setFilter}
        options={[{ value: 'all', label: '전체' }, { value: 'fe', label: '프론트엔드' }, { value: 'be', label: '백엔드' }, { value: 'design', label: '디자인' }]}
      />
    </div>
  );
}
