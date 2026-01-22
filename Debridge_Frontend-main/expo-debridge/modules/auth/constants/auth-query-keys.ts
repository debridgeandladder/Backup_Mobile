
// Query Keys - Enhanced for better organization
export const authKeys = {
    all: ['auth'] as const,
    profile: () => [...authKeys.all, 'profile'] as const,
    unverifiedProfile: () => [...authKeys.all, 'unverifiedProfile'] as const,
    session: () => [...authKeys.all, 'session'] as const,
    tokens: (type?:'refresh'|'access'|'temp') => type?[...authKeys.all, 'tokens',type]:[...authKeys.all, 'tokens'] as const,
    authStatus: () => [...authKeys.all, 'authStatus'] as const,
  } as const;
  