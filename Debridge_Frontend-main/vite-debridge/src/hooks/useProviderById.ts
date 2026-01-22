import { useQuery } from '@tanstack/react-query';
import { userService } from '@/services';

/**
 * Hook to fetch provider data by user ID
 * Uses the getServiceProviderPublic endpoint
 */
export const useProviderById = (userId: string) => {
  return useQuery({
    queryKey: ['provider', userId],
    queryFn: () => userService.getServiceProviderPublic(userId),
    enabled: !!userId,
  });
};