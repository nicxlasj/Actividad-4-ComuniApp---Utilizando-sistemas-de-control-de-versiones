import { render, screen } from '@testing-library/react';
import ServiceView from './ServiceView';

test('renders ServiceView', () => {
  render(<ServiceView />);
  expect(screen.getByText('Paseador de perros')).toBeInTheDocument();
});
