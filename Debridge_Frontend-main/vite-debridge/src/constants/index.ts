export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  USERS: '/users',
  USER_DETAIL: (userId: string) => `/users/${userId}`,
  USER_AUDIT_LOGS: (userId: string) => `/audit-tray/${userId}`,
  PROVIDER_AUDIT_LOGS: (providerId: string) => `/providers/${providerId}/audit-logs`,
  AUDIT_TRAY: '/audit-tray',  // NEW
  SERVICE_PROVIDERS: '/users/service-providers',
  SERVICE_USERS: '/users/service-users',
  LEADS: '/leads',
  LEAD_DETAIL: (id: string) => `/leads/${id}`,
  TAGS: '/tags',
  TRANSACTIONS: '/transactions',
  PROFILE: '/profile',
  LOGIN: '/login',
  RESET_PASSWORD: '/reset-password',
} as const;

export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'service_user',
  PROVIDER: 'service_provider',
} as const;

export const STATUS_COLORS = {
  success: 'status-success',
  error: 'status-error',
  warning: 'status-warning',
  muted: 'status-muted',
} as const;

export const ITEMS_PER_PAGE = 10;

export * from './queryKeys';
