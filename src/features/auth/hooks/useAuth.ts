import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const {
    user,
    token,
    isAuthenticated,
    setSession,
    clearSession,
  } = useAuthStore();

  return {
    user,
    token,
    isAuthenticated,
    setSession,
    clearSession,
  };
};