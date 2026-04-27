export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  API_PREFIX: '/api',
} as const;

export const getApiUrl = (endpoint: string): string => {
  return `${ENV.API_BASE_URL}${ENV.API_PREFIX}${endpoint}`;
};