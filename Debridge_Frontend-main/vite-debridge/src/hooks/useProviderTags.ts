import { useQuery } from '@tanstack/react-query';
import { serviceTagsService } from '@/services/serviceTagsService';

export const useProviderTags = (providerId: string) => {
  return useQuery({
    queryKey: ['provider-tags', providerId],
    queryFn: () => serviceTagsService.getProviderTags(providerId),
    enabled: !!providerId,
  });
};