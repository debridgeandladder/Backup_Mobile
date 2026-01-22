import { toast } from 'react-toastify';
import { openEndpoints } from './endpoints';
import tokenService from './tokenService';
import { useAuthStore } from '@/store/authStore';
import { extractAxiosError, isInDevMode } from '@/lib/utils';
import axios from 'axios';

export const API_BASE_URL = isInDevMode() ? import.meta.env.VITE_API_LOCAL : import.meta.env.VITE_API_BASE_URL;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ═══════════════════════════════════════════════════════════════════
// REFRESH TOKEN MUTEX - Prevents concurrent refresh attempts
// ═══════════════════════════════════════════════════════════════════

/**
 * Stores the in-progress refresh token operation.
 * All concurrent 401s share this same Promise.
 */

/**
 * Flag to prevent duplicate session clearing and error toasts
 * when multiple requests are waiting on a failed refresh.
 */
let isSessionCleared: boolean = false;

// Request interceptor: attach Bearer token
apiClient.interceptors.request.use(
  async (config) => {
    const token = useAuthStore.getState().accessToken;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ═══════════════════════════════════════════════════════════════════
// RESPONSE INTERCEPTOR - Handle 401 and refresh token with mutex
// ═══════════════════════════════════════════════════════════════════

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    try {
      const originalRequest = error.config || {};
      const originalReqUrl = originalRequest.url || ((originalRequest.baseURL || '') + (originalRequest.url || ''));

      const isOpenEndpoint = openEndpoints.includes(originalRequest.url);

      // Check if we should attempt token refresh
      const shouldAttemptRefresh = Boolean(
        error.response &&
        error.response.status === 401 &&
        !originalRequest._retry &&
        !isOpenEndpoint &&
        originalRequest.headers &&
        originalRequest.headers.Authorization
      );

      if (!shouldAttemptRefresh) {
        const errMsg = extractAxiosError(error);
        if (isInDevMode()) {
          console.log("API ERROR!! ", { errMsg });
        }
        toast.error(errMsg);
        return Promise.reject(error);
      }

      if (isInDevMode()) {
        console.log('[api.response] 401 detected, attempting token refresh', {
          url: originalReqUrl,
          _retry: originalRequest._retry,
        });
      }

      originalRequest._retry = true;

      // ═════════════════════════════════════════════════════════════
      // MUTEX: Only one refresh at a time
      // ═════════════════════════════════════════════════════════════

      // All concurrent 401s await the same refresh operation
      try {
        const newToken = await tokenService.refreshAccessToken()

        isInDevMode() && console.log('[api.response] Token refreshed:', {
          newTokenPresent: Boolean(newToken)
        });

        // Update store with new token
        useAuthStore.getState().setAccessToken(newToken);

        // Update request header with new token
        if (newToken && originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
        }

        isInDevMode() && console.log('[api.response] Retrying original request with new token:', {
          url: originalReqUrl,
        });

        // Retry the original request with new token
        return apiClient(originalRequest);

      } catch (refreshError) {
        // ═══════════════════════════════════════════════════════════
        // REFRESH FAILED - Clear session (only once)
        // ═══════════════════════════════════════════════════════════

        if (!isSessionCleared) {
          isSessionCleared = true;

          isInDevMode() && console.log('[api.response] Token refresh failed, clearing session and redirecting to login', {
            refreshError,
          });

          // Clear access token from store
          useAuthStore.getState().setAccessToken(null);

          // Clear refresh token from localStorage
          await tokenService.clearSession();

          // Show error to user (only once)
          toast.error('Session expired. Please log in again.');

          // Reset flag after a delay to allow for next login cycle
          setTimeout(() => {
            isSessionCleared = false;
          }, 1000);
        }

        // Reject all waiting requests
        return Promise.reject(error);
      }
    } catch (e) {
      // Fallback: if something goes wrong in interceptor, still reject error
      return Promise.reject(error);
    }
  }
);

export default apiClient;
