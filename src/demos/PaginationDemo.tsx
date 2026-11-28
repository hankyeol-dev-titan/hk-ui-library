import { useState } from 'react';
import { Pagination } from '../ui';

export default function PaginationDemo() {
  const [page, setPage] = useState(6);

  return (
    <div className="demo-stack">
      <Pagination page={page} pageCount={24} onChange={setPage} />
      <p className="demo-note" role="status">{page} / 24 페이지</p>
    </div>
  );
}
