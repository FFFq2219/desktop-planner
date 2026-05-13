import { formatMonthTitle, formatWeekTitle } from '../utils/dateUtils';
import dayjs from 'dayjs';

export default function CalendarHeader({ currentDate, view, onPrev, onNext, onToday, onViewChange }) {
  let title;
  if (view === 'month') {
    title = formatMonthTitle(currentDate.year(), currentDate.month());
  } else if (view === 'week') {
    title = formatWeekTitle(currentDate);
  } else {
    title = currentDate.format('YYYY年M月D日 dddd');
  }

  return (
    <div className="calendar-header">
      <div className="calendar-header-left">
        <button className="btn btn-icon" onClick={onPrev} title="上一个">&lt;</button>
        <button className="btn btn-today" onClick={onToday}>今天</button>
        <button className="btn btn-icon" onClick={onNext} title="下一个">&gt;</button>
        <h2 className="calendar-title">{title}</h2>
      </div>
      <div className="calendar-header-right">
        <div className="view-switcher">
          <button
            className={`btn btn-view ${view === 'month' ? 'active' : ''}`}
            onClick={() => onViewChange('month')}
          >月</button>
          <button
            className={`btn btn-view ${view === 'week' ? 'active' : ''}`}
            onClick={() => onViewChange('week')}
          >周</button>
          <button
            className={`btn btn-view ${view === 'day' ? 'active' : ''}`}
            onClick={() => onViewChange('day')}
          >日</button>
        </div>
      </div>
    </div>
  );
}
