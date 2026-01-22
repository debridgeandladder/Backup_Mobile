import { useQuery } from '@tanstack/react-query';
import { ProfileApiService } from '../services/profile-api';

export const useVerificationStatus = (userId: string) => {
  return useQuery({
    queryKey: ['verification-status', userId],
    queryFn: () => ProfileApiService.getVerificationStatus(userId),
    enabled: !!userId,
  });
};
