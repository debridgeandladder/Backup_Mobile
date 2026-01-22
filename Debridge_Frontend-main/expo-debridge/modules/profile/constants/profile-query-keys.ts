export const PROFILE_QUERY_KEYS = {
  all: ['profile'] as const,
  publicProvider: (id: string) => ['profile', 'public-provider', id] as const,
};
