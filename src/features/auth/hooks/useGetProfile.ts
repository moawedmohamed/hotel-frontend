import { useQuery } from '@tanstack/react-query';
import { authApi } from '../api/authApi';
import { useAuthStore } from '../store/authStore';

export const useGetProfile = () => {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['profile'],
    queryFn: authApi.getProfile,
    enabled: Boolean(token),
    staleTime: 1000 * 60,
  });
};
