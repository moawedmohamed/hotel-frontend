import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { authApi } from '../api/authApi';
import type { LoginCredentials } from '../types/auth.types';
import { useAuthStore } from '../store/authStore';

interface ApiError {
  message?: string;
}

const getErrorMessage = (error: unknown): string => {
  const axiosError = error as AxiosError<ApiError>;
  return axiosError.response?.data?.message || axiosError.message || 'Login failed. Please try again.';
};

export const useLogin = () => {
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => authApi.login(credentials),
    onSuccess: ({ accessToken, user }) => {
      setSession({ token: accessToken, user });
    },
    meta: {
      getErrorMessage,
    },
  });
};
