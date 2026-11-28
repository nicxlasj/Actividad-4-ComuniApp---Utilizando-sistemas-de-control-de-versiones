import { render, screen } from '@testing-library/react';
import ServicesPage from './ServicesPage';

test('renders ServicesPage', () => {
  render(<ServicesPage />);
  expect(screen.getByText('ComuniApp')).toBeInTheDocument();
});
