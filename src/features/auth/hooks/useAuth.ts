import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const {
    user,
    token,
    isAccountVerified,
    setSession,
    clearSession,
  } = useAuthStore();

  return {
    user,
    token,
    isAccountVerified,
    setSession,
    clearSession,
  };
};