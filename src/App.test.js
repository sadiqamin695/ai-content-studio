import { render, screen } from '@testing-library/react';
import App from './App';

test('renders generator form with results and favorites panels', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /blog idea generator/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/topic/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /generated ideas/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /favorites/i })).toBeInTheDocument();
  expect(screen.getByText(/no results yet/i)).toBeInTheDocument();
});
