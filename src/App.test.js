import { render, screen } from '@testing-library/react';
import App from './App';

test('renders generator settings form', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /blog generator/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/topic/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /generate content/i })).toBeInTheDocument();
});
