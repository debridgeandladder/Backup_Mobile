import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { RatingsApi } from '../services/ratings-api';
import { RATINGS_QUERY_KEYS } from '../constants/ratings-query-keys';
import { SubmitRatingRequest } from '../types';
import { requestKeys } from '@/modules/service-requests/hooks';

export const useCreateRating = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: SubmitRatingRequest) => RatingsApi.createRating(data),
    mutationKey: RATINGS_QUERY_KEYS.createRating,
    onSuccess(data, variables, onMutateResult, context) {
      // Invalidate provider ratings to show the new rating
      queryClient.invalidateQueries({ queryKey: RATINGS_QUERY_KEYS.providerRatings(variables.provider_id) });

      // Clear active user leads since the job should be complete after rating
      queryClient.invalidateQueries({ queryKey: requestKeys.activeUserLeads() });
    },
  });
};

export const useProviderRatings = (providerId: string) => {
  return useQuery({
    queryKey: RATINGS_QUERY_KEYS.providerRatings(providerId),
    queryFn: () => RatingsApi.getProviderRatings(providerId),
    enabled: !!providerId,
  });
};

export const useProviderScore = (providerId: string) => {
  return useQuery({
    queryKey: RATINGS_QUERY_KEYS.providerScore(providerId),
    queryFn: () => RatingsApi.getProviderScore(providerId),
    enabled: Boolean(providerId),
  });
};
