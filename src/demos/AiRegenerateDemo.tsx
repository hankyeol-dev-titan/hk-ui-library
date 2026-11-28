import { useState } from 'react';
import { ResponseVariants } from '../ui';

const pool = [
  '접근성은 모든 사용자가 같은 기능을 쓸 수 있게 하는 설계예요.',
  '접근성은 키보드, 스크린리더, 저시력 환경에서도 서비스가 동작하도록 만드는 일이에요.',
  '화면을 못 보거나 마우스를 못 써도 쓸 수 있어야 접근성이 있다고 말할 수 있어요.',
];

export default function AiRegenerateDemo() {
  const [variants, setVariants] = useState([pool[0]!]);
  const [loading, setLoading] = useState(false);

  const again = () => {
    setLoading(true);
    window.setTimeout(() => {
      setVariants((v) => [...v, pool[v.length % pool.length]!]);
      setLoading(false);
    }, 900);
  };

  return (
    <div className="demo-md">
      <ResponseVariants variants={variants} onRegenerate={again} loading={loading} />
    </div>
  );
}
