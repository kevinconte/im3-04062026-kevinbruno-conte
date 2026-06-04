import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      signIn(user, email, password);
      navigate(user.role === 'ADMIN' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Errore di accesso');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page page--centered">
      <div className="card">
        <div className="card__title-row">
          <h1 className="card__title">
            <span className="card__title-icon" aria-hidden="true">🐾</span> Bentornato/a
          </h1>
          <div className="card__back">
            <Link to="/" className="btn btn--ghost btn--sm card__back-link">
              Torna alla landing
            </Link>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form__group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="la-tua@email.com"
              required
              autoComplete="email"
            />
          </div>

          <div className="form__group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••••••"
              required
              autoComplete="current-password"
            />
          </div>

          {error && <p className="form__error">{error}</p>}

          <button type="submit" className="btn btn--primary" disabled={loading}>
            {loading ? 'Accesso in corso…' : 'Accedi'}
          </button>
        </form>

        <p className="card__footer">
          Non hai un account?{' '}
          <Link to="/register">Registrati</Link>
        </p>
      </div>
    </div>
  );
}
