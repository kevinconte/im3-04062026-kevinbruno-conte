import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Header() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    signOut();
    navigate('/');
  }

  if (!user) return null;

  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__logo">🐾 PawPerfect</div>
        <div className="header__right">
          <button className="header__nav-btn" onClick={() => navigate('/assistenza')}>
            Assistenza
          </button>
          <button className="header__logout" onClick={handleLogout}>
            Esci →
          </button>
        </div>
      </div>
    </header>
  );
}
