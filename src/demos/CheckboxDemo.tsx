import { useState } from 'react';
import { Checkbox } from '../ui';

const mails = [
  { key: 'start', label: '개강 안내' },
  { key: 'homework', label: '과제 알림' },
  { key: 'event', label: '이벤트 소식' },
] as const;

type MailKey = (typeof mails)[number]['key'];

export default function CheckboxDemo() {
  const [checked, setChecked] = useState<Record<MailKey, boolean>>({ start: true, homework: false, event: false });
  const count = mails.filter((m) => checked[m.key]).length;

  // 하위 항목 상태에 맞춰 전체 선택을 켜거나 끄고, 일부만 선택되면 중간 상태로 둔다
  const setAll = (value: boolean) => setChecked({ start: value, homework: value, event: value });

  return (
    <fieldset className="demo-group">
      <legend>수신할 메일</legend>

      <Checkbox
        label="전체 선택"
        checked={count === mails.length}
        indeterminate={count > 0 && count < mails.length}
        onChange={(e) => setAll(e.target.checked)}
      />

      <div className="sub">
        {mails.map((m) => (
          <Checkbox
            key={m.key}
            label={m.label}
            checked={checked[m.key]}
            onChange={(e) => setChecked((c) => ({ ...c, [m.key]: e.target.checked }))}
          />
        ))}
      </div>

      <Checkbox label="시스템 공지 (항상 수신)" checked disabled readOnly />
    </fieldset>
  );
}
