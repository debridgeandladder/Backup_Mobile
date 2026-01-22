import axios, { AxiosResponse } from 'axios';
import endpoints from './endpoints';
import { extractAxiosError, isInDevMode } from '@/lib/utils';
import { APIResponse } from '@/types';

const tokenRefreshClient = axios.create({
  baseURL: (isInDevMode() ? import.meta.env.VITE_API_LOCAL : import.meta.env.VITE_API_BASE_URL) + "/api",
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'accept': 'application/json',
  },
});

type TokenRefreshResponse = {
  accessToken: string;
  refreshToken: string;
};

const REFRESH_TOKEN_KEY = 'refresh_token';

let refreshPromise: Promise<AxiosResponse<APIResponse<TokenRefreshResponse>>> | null = null;

export const tokenService = {
  getRefreshToken(): string | null {
    console.log("get refresh token")
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  },
  setRefreshToken(refreshToken: string, rememberMe: boolean): void {
    if (rememberMe) {
      console.log("set refresh token ", refreshToken)
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    } else {
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    }
  },
  async clearSession(): Promise<void> {
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  },
  async refreshAccessToken(): Promise<string> {
    const refreshToken = this.getRefreshToken();

    if (isInDevMode()) {
      console.log("RE-TOKEN", refreshToken);
    }

    if (!refreshToken) {
      throw new Error('Missing refresh token');
    }

    console.log("REFRESHING TOKEN")
    try {
      if (!refreshPromise) {
        refreshPromise = tokenRefreshClient.post<APIResponse<TokenRefreshResponse>>(
          endpoints.auth.refresh,
          { refreshToken }
        ).finally(() => {
          // Clear the promise when complete (success or failure)
          refreshPromise = null;
        });
      }

      const response = await refreshPromise;
      console.log("REFRESHED TOKEN", response.data)
      const {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
      } = response.data.data;

      if (!newAccessToken) {
        throw new Error('Failed to refresh token');
      }

      const rememberMe = Boolean(localStorage.getItem(REFRESH_TOKEN_KEY));
      tokenService.setRefreshToken(newRefreshToken, rememberMe);
      return newAccessToken;
    } catch (error) {
      if (isInDevMode()) {
        console.log('Error refreshing token:', {
          url: endpoints.auth.refresh,
          error: extractAxiosError(error)
        });
      }
      throw extractAxiosError(error);
    }
  },
};

export default tokenService; 
