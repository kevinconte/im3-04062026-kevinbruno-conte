import { createContext, useContext, useState, type ReactNode } from 'react';
import type { UserDTO } from '../types';

interface AuthState {
  user: UserDTO | null;
  email: string;
  password: string;
}

interface AuthContextValue extends AuthState {
  signIn: (user: UserDTO, email: string, password: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, email: '', password: '' });

  function signIn(user: UserDTO, email: string, password: string) {
    setState({ user, email, password });
  }

  function signOut() {
    setState({ user: null, email: '', password: '' });
  }

  return (
    <AuthContext.Provider value={{ ...state, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
