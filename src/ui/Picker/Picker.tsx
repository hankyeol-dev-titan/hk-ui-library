import { useId, useState } from 'react';
import { cx } from '../_shared/cx';
import { Icon } from '../Icon/Icon';
import type { DatePickerProps, TimeSlotsProps } from '../../types/props/Picker';
import './Picker.css';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date, b: Date) => startOfDay(a).getTime() === startOfDay(b).getTime();
const pad = (n: number) => String(n).padStart(2, '0');

/** 2026.10.31 (토) 처럼 날짜를 일정한 형식으로 만든다. 시간을 넘기면 뒤에 붙인다. */
export function formatPickedDate(date: Date, time?: string): string {
  const base = `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())} (${WEEKDAYS[date.getDay()]})`;
  return time ? `${base} ${time}` : base;
}

/** 달력에서 날짜 하나를 고른다. */
export function DatePicker({ value, onChange, minDate, defaultMonth, className }: DatePickerProps) {
  const today = startOfDay(new Date());
  const min = minDate === null ? null : startOfDay(minDate ?? today);
  const initial = value ?? defaultMonth ?? today;
  const [view, setView] = useState({ y: initial.getFullYear(), m: initial.getMonth() });

  const first = new Date(view.y, view.m, 1).getDay(); // 1일의 요일 = 앞쪽 빈칸 수
  const last = new Date(view.y, view.m + 1, 0).getDate(); // 그 달의 마지막 날

  const move = (delta: number) => {
    const d = new Date(view.y, view.m + delta, 1);
    setView({ y: d.getFullYear(), m: d.getMonth() });
  };

  return (
    <div className={cx('ui-date-picker', className)}>
      <div className="head">
        <button type="button" aria-label="이전 달" onClick={() => move(-1)}>
          <Icon name="chevron-left" size={18} />
        </button>
        <b aria-live="polite">
          {view.y}년 {view.m + 1}월
        </b>
        <button type="button" aria-label="다음 달" onClick={() => move(1)}>
          <Icon name="chevron-right" size={18} />
        </button>
      </div>

      <div className="weekdays" aria-hidden="true">
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>

      <div className="days">
        {Array.from({ length: first }, (_, i) => (
          <span key={`blank-${i}`} />
        ))}
        {Array.from({ length: last }, (_, i) => {
          const date = new Date(view.y, view.m, i + 1);
          return (
            <button
              key={i}
              type="button"
              className="day"
              aria-label={`${view.y}년 ${view.m + 1}월 ${i + 1}일`}
              aria-pressed={value ? sameDay(value, date) : false}
              data-today={sameDay(date, today) || undefined}
              disabled={min !== null && date < min}
              onClick={() => onChange(date)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** 정해진 시간대 중 하나를 고른다. */
export function TimeSlots({ options, value, onChange, legend = '시간', className }: TimeSlotsProps) {
  const name = useId();
  return (
    <fieldset className={cx('ui-time-slots', className)}>
      <legend>{legend}</legend>
      {options.map((o) => (
        <label key={o}>
          <input type="radio" name={name} value={o} checked={o === value} onChange={() => onChange(o)} />
          <span>{o}</span>
        </label>
      ))}
    </fieldset>
  );
}
