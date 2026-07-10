import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Notion clone workspace', () => {
  render(<App />);
  expect(screen.getByText('Notion Clone')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Launch tracker/i })).toBeInTheDocument();
  expect(screen.getByText(/Test this without terminal commands/i)).toBeInTheDocument();
});
