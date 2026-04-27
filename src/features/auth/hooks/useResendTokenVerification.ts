import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { authApi } from '../api/authApi';

interface ApiError {
  message?: string;
}

const getErrorMessage = (error: unknown): string => {
  const axiosError = error as AxiosError<ApiError>;
  return axiosError.response?.data?.message || axiosError.message || 'Unable to resend verification email.';
};

export const useResendTokenVerification = () => {
  return useMutation({
    mutationFn: async (email: string) => authApi.resendTokenVerification({ email }),
    meta: {
      getErrorMessage,
    },
  });
};
