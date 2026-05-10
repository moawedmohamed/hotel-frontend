import { create } from 'zustand';
import type { User } from '../../../entities/user/user.types';

interface AuthStore {
  user: User | null;
  token: string | null;
  isAccountVerified: boolean;
}

interface AuthActions {
  setSession: (payload: { user: User; token: string }) => void;
  setUser: (user: User) => void;
  clearSession: () => void;
}

type AuthStoreType = AuthStore & AuthActions;

const loadInitialSession = (): Pick<AuthStore, 'user' | 'token' | 'isAccountVerified'> => {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');

  if (!token || !userStr) {
    return { user: null, token: null, isAccountVerified: false };
  }

  try {
    const user = JSON.parse(userStr) as User;
    return { user, token, isAccountVerified: user.isAccountVerified };
  } catch {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return { user: null, token: null, isAccountVerified: false };
  }
};

export const useAuthStore = create<AuthStoreType>((set) => ({
  ...loadInitialSession(),
  setSession: ({ user, token }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));

    set({ user, token, isAccountVerified: user.isAccountVerified });
  },

  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));

    set({ user, isAccountVerified: user.isAccountVerified });
  },

  clearSession: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    set({ user: null, token: null, isAccountVerified: false });
  },
}));