import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import store from './store/store';

test('anonymous visitors land on the login page', () => {
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    </Provider>
  );
  expect(screen.getByRole('button', { name: /se connecter/i })).toBeInTheDocument();
});

test('demo opens five fixtures and filters the upcoming schedule', () => {
  render(
    <Provider store={store}>
      <MemoryRouter>
        <App />
      </MemoryRouter>
    </Provider>
  );
  fireEvent.click(screen.getByText('Essayer la démo'));
  expect(screen.getByText('Tableau de bord')).toBeInTheDocument();
  expect(document.querySelectorAll('time')).toHaveLength(5);
  fireEvent.click(screen.getByText('Matchs à venir'));
  expect(screen.getByLabelText(/Statut/)).toHaveValue('À venir');
  fireEvent.click(screen.getByText('Réinitialiser'));
  expect(screen.getByLabelText(/Statut/)).toHaveValue('');
  fireEvent.click(screen.getByText('Déconnexion'));
  expect(screen.getByText('Connexion')).toBeInTheDocument();
});
