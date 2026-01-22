import axios, { AxiosInstance } from 'axios';
import { TokenManager } from '@/modules/auth/services/token-manager';
import { showToast } from '@/libs/toast';
import { extractAxiosError, extractZodError } from '@/utils';
import { useUserStore } from '@/shared/store/user-store';
import { ENDPOINTS } from '@/consts/endpoints';
import { AuthSessionService } from '../services';

let isRefreshing = false;
let refreshPromise: Promise<string> | null = null;

const extractErr = (error: unknown) => {
	const errMsg = extractAxiosError(error) || extractZodError(error);
	return errMsg;
};

export const initAxiosAuth = (api: AxiosInstance) => {
	api.interceptors.request.use(async (config) => {
		const token = await TokenManager.getToken();
		if (token && config.headers) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	});

	api.interceptors.response.use(
		(response) => response,

		async (error) => {
			const originalRequest = error.config;
			const originalReqUrl = originalRequest.url || (originalRequest.baseURL + originalRequest.url);

			const is401 = error.response?.status === 401;
			const isRetried = originalRequest._retry;
			const isLoginEndpoint = originalReqUrl.endsWith(ENDPOINTS.login);
			const hasAuthHeader = originalRequest.headers?.Authorization;

			if (!is401 || isRetried || isLoginEndpoint || !hasAuthHeader) {
				return Promise.reject(new Error(extractErr(error)));
			}

			originalRequest._retry = true;

			try {
				let newToken: string;

				if (!isRefreshing) {
					isRefreshing = true;
					refreshPromise = TokenManager.refreshToken()
						.then((token) => {
							newToken = token;
							return token;
						})
						.catch((err) => {
							refreshPromise = null;
							throw err;
						})
						.finally(() => {
							isRefreshing = false;
						});
				}

				newToken = await refreshPromise!;

				if (originalRequest.headers) {
					originalRequest.headers.Authorization = `Bearer ${newToken}`;
				}
				return api(originalRequest);
			} catch (refreshError) {
				console.error('Failed to refresh token:', refreshError);
				if (axios.isAxiosError(refreshError) && (!refreshError.response || refreshError.code !== 'ERR_NETWORK')) {
					useUserStore.getState().clearProfile();
					AuthSessionService.clearSession();	
					showToast({ type: 'error', text1: 'Session expired. Please log in again.' });
				}
				return Promise.reject(new Error(extractErr(refreshError)));
			}
		}
	);
};
