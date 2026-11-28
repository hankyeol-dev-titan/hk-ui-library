import { useId, useState } from 'react';
import { InlineError } from '../ui';

export default function InlineErrorDemo() {
  const id = useId();
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const error = touched && !/^\S+@\S+\.\S+$/.test(email) ? '이메일 형식이 맞지 않아요. 예: name@example.com' : undefined;

  return (
    <div className="demo-field demo-sm">
      <label htmlFor={id}>이메일</label>
      <input id={id} value={email} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched(true)} />
      <InlineError id={`${id}-e`}>{error}</InlineError>
    </div>
  );
}
