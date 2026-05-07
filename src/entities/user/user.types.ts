export interface User {
  id: number;
  email: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  isVerified: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  name?: string;
}

export interface AuthReturnType {
  accessToken: string;
  user: User;
}