export const RATINGS_QUERY_KEYS = {
  providerRatings: (providerId: string) => ['ratings', 'provider', providerId],
  providerScore: (providerId: string) => ['ratings', 'score', providerId],
  createRating: ['ratings', 'create'],
};