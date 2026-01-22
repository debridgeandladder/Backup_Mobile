export const userQueryKeys = {
  list: (filters?: any) => ['users', 'list', ...(filters ? Object.values(filters) : [])],
  allProviders: (filters?: any) => [...userQueryKeys.list(filters), 'providers'],
  allServiceUsers: (filters?: any) => [...userQueryKeys.list(filters), 'service-users'],
  allUsersCount: (filters?: any) => ['all-users-count', filters] as const,
  detail: (userId: string) => ['users', 'detail', userId],
} as const;
