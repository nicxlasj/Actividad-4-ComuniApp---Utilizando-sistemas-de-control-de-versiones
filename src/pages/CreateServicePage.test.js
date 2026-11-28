import { render, screen, fireEvent } from '@testing-library/react';
import CreateServicePage from './CreateServicePage';

test('renders CreateServicePage', () => {
  render(<CreateServicePage />);
  expect(screen.getByText('Crear Nuevo Servicio')).toBeInTheDocument();
});

test('shows modal on submit', () => {
  render(<CreateServicePage />);
  fireEvent.submit(screen.getByRole('button', { name: 'Crear Servicio' }));
  expect(screen.getByText('¡Servicio Creado!')).toBeInTheDocument();
});
