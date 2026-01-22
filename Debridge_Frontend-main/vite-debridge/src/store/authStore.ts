import { create } from 'zustand';
import { AuthUser } from '../types';
import { authService } from '../services/authService';
import { tokenService } from '../services/tokenService';

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean | undefined;
  init: () => Promise<void>;
  login: (user: AuthUser, accessToken?: string) => void;
  setAccessToken: (token: string | null) => void;
  logout: (navigateFn?: any) => Promise<void>;
  updateUser: (updates: Partial<AuthUser>) => void;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  user: null,
  accessToken: null,
  isAuthenticated: undefined,

  init: async () => {
    const refreshToken = tokenService.getRefreshToken();

    // No refresh token - user not logged in
    if (!refreshToken) {
      set({ user: null, accessToken: null, isAuthenticated: false });
      return;
    }

    try {
      // Refresh token exists - attempt to get new access token
      console.log("refreshing token")
      const newAccessToken = await tokenService.refreshAccessToken();
      
      // Set the new access token in the store
      set({ accessToken: newAccessToken });
      // Fetch user profile using the newly refreshed access token
      console.log("fetching profile")
      const user = await authService.getProfile();
      console.log("profile fetched")
      
      // Successfully authenticated - update store with user data
      set({ user, isAuthenticated: true });
      
    } catch (error) {
      // Any error during refresh or profile fetch - clear session
      await tokenService.clearSession();
      set({ user: null, accessToken: null, isAuthenticated: false });
      
      if (import.meta.env.DEV) {
        console.log('[authStore.init] Authentication failed:', error);
      }
    }
  },

  login: (user, accessToken) => {
    set({ user, accessToken: accessToken || null, isAuthenticated: true });
  },

  logout: async (navigate) => {
    console.log("LOGGING OUT")
    set({ user: null, accessToken: null, isAuthenticated: false });
    console.log("USER CLEARED FROM STORE")
    if (navigate) navigate('/login')
  },

  setAccessToken: (token) => {
    set({ accessToken: token });
  },

  updateUser: (updates) => {
    const { user } = get();
    if (user) {
      set({ user: { ...user, ...updates } });
    }
  },
}));
