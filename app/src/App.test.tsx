import { render, screen } from '@testing-library/react';
import { Provider as AlertProvider } from 'react-alert';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders the Animo navigation', () => {
  render(
    <AlertProvider template={() => null}>
      <MemoryRouter>
        <App />
      </MemoryRouter>
    </AlertProvider>,
  );

  expect(screen.getByRole('link', { name: 'Animo' })).toBeInTheDocument();
});
