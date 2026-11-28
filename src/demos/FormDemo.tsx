import { useState } from 'react';
import { Button, Dropdown, Field, Form, Input, useForm, type FormRules } from '../ui';

type Values = {
  name: string;
  email: string;
  track: string | null;
  memo: string;
};

const rules: FormRules<Values> = {
  name: (v) => (v.trim() ? '' : '이름을 입력해 주세요.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : '이메일 형식이 올바르지 않습니다.'),
  track: (v) => (v ? '' : '분야를 선택해 주세요.'),
};

export default function FormDemo() {
  const form = useForm<Values>({ name: '', email: '', track: null, memo: '' }, rules);
  const [done, setDone] = useState('');

  return (
    <div className="demo-md demo-panel">
      <Form onSubmit={form.handleSubmit((v) => { setDone(`${v.name} 님, 신청이 접수되었습니다.`); form.reset(); })}>
        <Field label="이름" error={form.errors.name}>
          {(c) => (
            <Input
              id={c.id}
              name="name"
              aria-labelledby={c.labelId}
              aria-describedby={c.describedBy}
              invalid={c.invalid}
              value={form.values.name}
              onChange={(e) => form.setValue('name', e.target.value)}
              onBlur={() => form.onBlur('name')}
            />
          )}
        </Field>
        <Field label="이메일" help="수강 안내를 받을 주소입니다." error={form.errors.email}>
          {(c) => (
            <Input
              id={c.id}
              name="email"
              type="email"
              aria-labelledby={c.labelId}
              aria-describedby={c.describedBy}
              invalid={c.invalid}
              value={form.values.email}
              onChange={(e) => form.setValue('email', e.target.value)}
              onBlur={() => form.onBlur('email')}
            />
          )}
        </Field>
        <Dropdown
          label="관심 분야"
          name="track"
          placeholder="선택"
          options={[{ value: 'fe', label: '프론트엔드' }, { value: 'be', label: '백엔드' }, { value: 'design', label: '디자인' }]}
          value={form.values.track}
          onChange={(v) => form.setValue('track', v, true)}
          error={form.errors.track}
        />
        <Button type="submit" variant="mark">신청하기</Button>
        {done && <p className="demo-note" role="status">{done}</p>}
      </Form>
    </div>
  );
}
