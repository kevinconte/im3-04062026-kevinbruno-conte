import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api';

export function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    surname: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({ ...form, role: 'USER' });
      navigate('/login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Errore durante la registrazione');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page page--centered">
      <div className="card">
        <div className="card__title-row">
          <h1 className="card__title">
            <span className="card__title-icon" aria-hidden="true">🐾</span> Benvenuto/a
          </h1>
          <div className="card__back">
            <Link to="/" className="btn btn--ghost btn--sm card__back-link">
              Torna alla landing
            </Link>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form__row">
            <div className="form__group">
              <label htmlFor="name">Nome</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Mario"
                required
              />
            </div>
            <div className="form__group">
              <label htmlFor="surname">Cognome</label>
              <input
                id="surname"
                name="surname"
                type="text"
                value={form.surname}
                onChange={handleChange}
                placeholder="Rossi"
                required
              />
            </div>
          </div>

          <div className="form__group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="mario.rossi@email.com"
              required
              autoComplete="email"
            />
          </div>

          <div className="form__group">
            <label htmlFor="password">
              Password
              <span className="form__hint"> (min. 16 caratteri, maiuscola e numero)</span>
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••••••••••"
              required
              minLength={16}
              autoComplete="new-password"
            />
          </div>

          {error && <p className="form__error">{error}</p>}

          <button type="submit" className="btn btn--primary" disabled={loading}>
            {loading ? 'Registrazione…' : 'Crea account'}
          </button>
        </form>

        <p className="card__footer">
          Hai già un account?{' '}
          <Link to="/login">Accedi</Link>
        </p>
      </div>
    </div>
  );
}
