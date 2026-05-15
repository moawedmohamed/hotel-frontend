import axiosInstance from '../../../shared/api/axios';
import type { AuthResponse, LoginRequest, RegisterRequest } from '../../../entities/user/user.types';

interface VerifyEmailResponse {
  message?: string;
}

interface ResendVerificationPayload {
  email: string;
}

export const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/users/login', data);
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/users/register', data);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await axiosInstance.post('/users/logout');
  },

  getProfile: async (): Promise<AuthResponse['user']> => {
    const response = await axiosInstance.get<AuthResponse['user']>('/users/profile');
    return response.data;
  },

  verifyEmail: async (token: string): Promise<VerifyEmailResponse> => {
    const response = await axiosInstance.get<VerifyEmailResponse>(`/users/verify-email?token=${token}`);
    return response.data;
  },

  resendTokenVerification: async (payload: ResendVerificationPayload): Promise<VerifyEmailResponse> => {
    const response = await axiosInstance.post<VerifyEmailResponse>('/users/resend-verification-email', payload);
    return response.data;
  },
};