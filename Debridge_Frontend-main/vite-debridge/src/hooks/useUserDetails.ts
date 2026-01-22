import { useQuery } from '@tanstack/react-query';
import { endpoints } from '@/services/endpoints';
import { apiClient } from '@/services/api';
import { User } from '@/types';

export function useUserDetails(userId: string) {
  return useQuery({
    queryKey: ['users', 'detail', userId],
    queryFn: async () => {
      const response = await apiClient.get<{ success: boolean; data: User }>(
        endpoints.users.getUserById(userId)
      );
      return response.data.data;
    },
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}