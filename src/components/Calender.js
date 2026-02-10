import React from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isSameMonth } from 'date-fns';
import './Calender.css';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const Calendar = ({ date }) => {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  return (
    <div className="card shadow-sm mx-auto" style={{ maxWidth: '350px' }}>
    {/* Header: Month and Year */}
      <div className="card-header bg-white border-bottom-0 text-center pt-4">
        <h5 className="fw-bold text-uppercase tracking-wide">
          {format(date, 'MMMM yyyy')}
        </h5>
      </div>

      <div className="card-body px-3 pb-4">
        {/* Weekday labels */}
        <div className="row g-0 mb-2">
          {DAYS_OF_WEEK.map((day) => (
            <div key={day} className="col17 text-center fw-bold text-secondary small">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="row g-0">
          {days.map((day, idx) => {
            const isCurrentMonth = isSameMonth(day, monthStart);
            const isSelected = isSameDay(day, date);

            return (
              <div key={idx} className="col17 d-flex justify-content-center py-1">
                <span
                  data-testid="day-cell"
                  className={`d-flex align-items-center justify-content-center rounded-circle dayCircle ${
                    isCurrentMonth ? 'text-dark' : 'text-muted opacity-25'
                  } ${isSelected ? 'bg-primary text-white fw-bold shadow-sm' : ''}`}
                  aria-selected={isSelected}
                >
                  {format(day, 'd')}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
