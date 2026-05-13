import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';

dayjs.locale('zh-cn');

export function getMonthDays(year, month) {
  const firstDay = dayjs(`${year}-${String(month + 1).padStart(2, '0')}-01`);
  const startDay = firstDay.startOf('week');
  const endDay = firstDay.endOf('month').endOf('week');

  const days = [];
  let current = startDay;
  while (current.isBefore(endDay) || current.isSame(endDay, 'day')) {
    days.push(current);
    current = current.add(1, 'day');
  }
  return days;
}

export function getWeekDays(date) {
  const start = date.startOf('week');
  const days = [];
  for (let i = 0; i < 7; i++) {
    days.push(start.add(i, 'day'));
  }
  return days;
}

export function formatMonthTitle(year, month) {
  return `${year}年${month + 1}月`;
}

export function formatWeekTitle(date) {
  const start = date.startOf('week');
  const end = date.endOf('week');
  return `${start.format('M月D日')} - ${end.format('M月D日')}`;
}

export function isSameDay(a, b) {
  return a.format('YYYY-MM-DD') === b.format('YYYY-MM-DD');
}

export function isCurrentMonth(day, year, month) {
  return day.month() === month && day.year() === year;
}

export function isToday(day) {
  return day.format('YYYY-MM-DD') === dayjs().format('YYYY-MM-DD');
}

export const WEEKDAY_NAMES = ['日', '一', '二', '三', '四', '五', '六'];

export function getHoursForDayView() {
  return Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);
}
