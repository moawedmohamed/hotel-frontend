import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { authApi } from '../api/authApi';

interface ApiError {
  message?: string;
}

const getErrorMessage = (error: unknown): string => {
  const axiosError = error as AxiosError<ApiError>;
  return axiosError.response?.data?.message || axiosError.message || 'Invalid or expired token.';
};

export const useVerifyEmail = () => {
  return useMutation({
    mutationFn: async (token: string) => authApi.verifyEmail(token),
    meta: {
      getErrorMessage,
    },
  });
};
