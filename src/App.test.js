import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('shows loader on initial render', () => {
  render(<App />);
  const loadingText = screen.getByText(/Initializing AI System/i);
  expect(loadingText).toBeInTheDocument();
});
