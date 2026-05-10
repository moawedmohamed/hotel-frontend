import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { authApi } from '../api/authApi';
import type { RegisterData } from '../types/auth.types';

interface ApiError {
  message?: string;
}

const getErrorMessage = (error: unknown): string => {
  const axiosError = error as AxiosError<ApiError>;
  return axiosError.response?.data?.message || axiosError.message || 'Registration failed. Please try again.';
};

export const useRegister = () => {
  return useMutation({
    mutationFn: async (data: RegisterData) => {
      const payload = {
        email: data.email,
        password: data.password,
        username: data.username,
      };

      return authApi.register(payload);
    },
    meta: {
      getErrorMessage,
    },
  });
};
