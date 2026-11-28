import { useState } from 'react';
import { Icon, InputField } from '../ui';

export default function InputFieldDemo() {
  const [bio, setBio] = useState('');
  const [pw, setPw] = useState('');

  return (
    <div className="demo-md demo-stack">
      <InputField label="강의 이름" placeholder="예: 접근성 입문" help="수강생에게 그대로 보입니다." />
      <InputField label="검색" startAddon={<Icon name="search" />} placeholder="강사 이름" />
      <InputField label="수강료" endAddon="원" inputMode="numeric" defaultValue="189000" />
      <InputField label="비밀번호" type="password" revealable value={pw} onChange={(e) => setPw(e.target.value)} error={pw && pw.length < 8 ? '8자 이상 입력해 주세요.' : undefined} />
      <InputField label="한 줄 소개" maxLength={40} showCount value={bio} onChange={(e) => setBio(e.target.value)} />
      <InputField label="비활성" disabled defaultValue="수정할 수 없습니다" />
    </div>
  );
}
