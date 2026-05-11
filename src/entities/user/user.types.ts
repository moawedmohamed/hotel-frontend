export interface User {
  id: number;
  email: string;
  username?: string;
  isAccountVerified: boolean;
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
  username?: string;
}

export interface AuthReturnType {
  accessToken: string;
  user: User;
}