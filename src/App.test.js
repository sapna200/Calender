import { render, screen } from '@testing-library/react';
import App from './App';

test('renders calendar component library heading', () => {
  render(<App />);
  expect(screen.getByText('Calendar Component Library')).toBeInTheDocument();
});