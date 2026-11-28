import { useState } from 'react';
import { DatePicker, TimeSlots, formatPickedDate } from '../ui';

const today = new Date();
today.setHours(0, 0, 0, 0);

export default function PickerDemo() {
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState('');

  return (
    <div className="demo-picker">
      <DatePicker value={date} onChange={setDate} minDate={today} />
      <TimeSlots legend="상담 시간" options={['10:00', '11:00', '14:00', '15:30', '17:00']} value={time} onChange={setTime} />
      <p className="demo-note" role="status">{date ? formatPickedDate(date, time || undefined) : '날짜를 선택해 주세요.'}</p>
    </div>
  );
}
