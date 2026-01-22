export const leadQueryKeys = {
  list: (filters?: Record<string, unknown>) => ['leads', 'list', ...(filters ? Object.values(filters).filter(v => v != null && v !== '') : [])],
  detail: (id: string) => ['leads', 'detail', id],
  stats: () => ['leads', 'stats'],
} as const;