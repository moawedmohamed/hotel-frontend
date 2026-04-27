import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api/authApi';
import { useAuthStore } from '../store/authStore';

export const useLogout = () => {
  const clearSession = useAuthStore((state) => state.clearSession);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => authApi.logout(),
    onSuccess: () => {
      clearSession();
      queryClient.removeQueries({ queryKey: ['profile'] });
    },
    onError: () => {
      clearSession();
      queryClient.removeQueries({ queryKey: ['profile'] });
    },
  });
};
