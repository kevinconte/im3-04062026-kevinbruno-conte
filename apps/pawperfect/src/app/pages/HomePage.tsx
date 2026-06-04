
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LandingPage } from './LandingPage';

export function HomePage() {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <LandingPage />;
}
