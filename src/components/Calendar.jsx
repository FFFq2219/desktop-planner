import React from 'react';
import { getMonthDays, getWeekDays, getHoursForDayView, isSameDay, isCurrentMonth, isToday, WEEKDAY_NAMES } from '../utils/dateUtils';

export default function Calendar({ currentDate, view, selectedDate, tasks, onSelectDate }) {
  const taskCounts = {};
  tasks.forEach((t) => {
    taskCounts[t.date] = (taskCounts[t.date] || 0) + 1;
  });

  if (view === 'month') {
    return <MonthView currentDate={currentDate} selectedDate={selectedDate} taskCounts={taskCounts} onSelectDate={onSelectDate} />;
  }
  if (view === 'week') {
    return <WeekView currentDate={currentDate} selectedDate={selectedDate} tasks={tasks} taskCounts={taskCounts} onSelectDate={onSelectDate} />;
  }
  return <DayView currentDate={currentDate} tasks={tasks} />;
}

function MonthView({ currentDate, selectedDate, taskCounts, onSelectDate }) {
  const year = currentDate.year();
  const month = currentDate.month();
  const days = getMonthDays(year, month);

  return (
    <div className="calendar-grid month-view">
      {WEEKDAY_NAMES.map((name) => (
        <div key={name} className="calendar-weekday">{name}</div>
      ))}
      {days.map((day) => {
        const dateStr = day.format('YYYY-MM-DD');
        const selected = isSameDay(day, selectedDate);
        const inMonth = isCurrentMonth(day, year, month);
        const today = isToday(day);
        const count = taskCounts[dateStr] || 0;

        return (
          <div
            key={dateStr}
            className={`calendar-day ${inMonth ? '' : 'outside'} ${selected ? 'selected' : ''} ${today ? 'today' : ''}`}
            onClick={() => onSelectDate(day)}
          >
            <span className="day-number">{day.date()}</span>
            {count > 0 && <span className="day-dots">{'.'.repeat(Math.min(count, 5))}</span>}
          </div>
        );
      })}
    </div>
  );
}

function WeekView({ currentDate, selectedDate, tasks, taskCounts, onSelectDate }) {
  const days = getWeekDays(currentDate);

  return (
    <div className="calendar-grid week-view">
      <div className="week-time-col"></div>
      {days.map((day) => (
        <div
          key={day.format('YYYY-MM-DD')}
          className={`week-day-header ${isSameDay(day, selectedDate) ? 'selected' : ''} ${isToday(day) ? 'today' : ''}`}
          onClick={() => onSelectDate(day)}
        >
          <span className="week-day-name">{WEEKDAY_NAMES[day.day()]}</span>
          <span className="week-day-num">{day.date()}</span>
          {taskCounts[day.format('YYYY-MM-DD')] > 0 && (
            <span className="week-day-count">{taskCounts[day.format('YYYY-MM-DD')]}</span>
          )}
        </div>
      ))}
      {getHoursForDayView().map((hour) => (
        <React.Fragment key={hour}>
          <div className="week-time-label">{hour}</div>
          {days.map((day) => (
            <div key={`${day.format('YYYY-MM-DD')}-${hour}`} className="week-cell">
              {tasks
                .filter((t) => t.date === day.format('YYYY-MM-DD') && t.time && t.time.startsWith(hour.slice(0, 2)))
                .map((t) => (
                  <div key={t.id} className={`week-task priority-${t.priority} ${t.completed ? 'completed' : ''}`}>
                    {t.title}
                  </div>
                ))}
            </div>
          ))}
        </React.Fragment>
      ))}
    </div>
  );
}

function DayView({ currentDate, tasks }) {
  const dayTasks = tasks.filter((t) => t.date === currentDate.format('YYYY-MM-DD'));

  return (
    <div className="day-view">
      <div className="day-view-header">
        <h3>{currentDate.format('YYYY年M月D日 dddd')}</h3>
      </div>
      <div className="day-timeline">
        {getHoursForDayView().map((hour) => {
          const hourTasks = dayTasks.filter((t) => t.time && t.time.startsWith(hour.slice(0, 2)));
          return (
            <div key={hour} className="day-row">
              <span className="day-time-label">{hour}</span>
              <div className="day-row-content">
                {hourTasks.map((t) => (
                  <div key={t.id} className={`day-task priority-${t.priority} ${t.completed ? 'completed' : ''}`}>
                    <span className="day-task-time">{t.time}</span>
                    <span className="day-task-title">{t.title}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
