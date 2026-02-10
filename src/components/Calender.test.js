import { render, screen } from '@testing-library/react';
import { Calendar } from './Calender';

describe('Calendar Component', () => {
  it('displays the correct month and year', () => {
    const date = new Date(2022, 9, 3);
    render(<Calendar date={date} />);
    expect(screen.getByText('October 2022')).toBeInTheDocument();
  });

  it('shows all weekday headers', () => {
    const date = new Date(2022, 9, 3);
    render(<Calendar date={date} />);
    
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    weekdays.forEach((day) => {
      expect(screen.getByText(day)).toBeInTheDocument();
    });
  });

  it('highlights the selected date', () => {
    const date = new Date(2022, 9, 3);
    render(<Calendar date={date} />);
    
    const dayCells = screen.getAllByTestId('day-cell');
    const selectedCell = dayCells.find((cell) => cell.textContent === '3');
    
    expect(selectedCell).toHaveAttribute('aria-selected', 'true');
    expect(selectedCell).toHaveClass('bg-primary', 'text-white');
  });
});