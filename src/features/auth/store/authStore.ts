import { create } from 'zustand';
import type { User } from '../../../entities/user/user.types';

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

interface AuthActions {
  setSession: (payload: { user: User; token: string }) => void;
  clearSession: () => void;
}

type AuthStoreType = AuthStore & AuthActions;

const loadInitialSession = (): Pick<AuthStore, 'user' | 'token' | 'isAuthenticated'> => {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');

  if (!token || !userStr) {
    return { user: null, token: null, isAuthenticated: false };
  }

  try {
    const user = JSON.parse(userStr) as User;
    return { user, token, isAuthenticated: true };
  } catch {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return { user: null, token: null, isAuthenticated: false };
  }
};

export const useAuthStore = create<AuthStoreType>((set) => ({
  ...loadInitialSession(),
  setSession: ({ user, token }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));

    set({ user, token, isAuthenticated: true });
  },

  clearSession: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    set({ user: null, token: null, isAuthenticated: false });
  },
}));