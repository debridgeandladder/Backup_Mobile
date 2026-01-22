import { ENDPOINTS } from '@/consts/endpoints';
import { log } from '@/libs/logger';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

//token here is the Authorization Bearer/Access Token
const TOKEN_KEY = 'auth-token';
const REFRESH_KEY = 'refresh-token';
const TEMP_TOKEN_KEY = 'temp-token';
const CREDENTIALS_KEY = 'user-credentials';



export const TokenManager = {
  getToken: async () => {
    log('getToken:START');
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    log('getToken:END', { token: token?.slice(0, 10) + '...' });
    return token;
  },

  getRefreshToken: async () => {
    log('getRefreshToken:START');
    const token = await SecureStore.getItemAsync(REFRESH_KEY);
    log('getRefreshToken:END', { token });
    return token;
  },

  getTempToken: async () => {
    log('getTempToken:START');
    const token = await SecureStore.getItemAsync(TEMP_TOKEN_KEY);
    log('getTempToken:END', { token });
    return token;
  },
  setToken: (token: string) => SecureStore.setItemAsync(TOKEN_KEY, token),
  setRefreshToken: async (reToken: string) => {
    log('setReToken:END', { reToken });
   await SecureStore.setItemAsync(REFRESH_KEY, reToken)
  },


  setTempToken: async (tempToken: string) => {
    log('setTempToken:START', { tempToken });
    await SecureStore.setItemAsync(TEMP_TOKEN_KEY, tempToken);
    log('setTempToken:END');
  },

  clearToken: () => SecureStore.deleteItemAsync(TOKEN_KEY),
  clearRefreshToken: () => SecureStore.deleteItemAsync(REFRESH_KEY),
  clearTempToken: () => SecureStore.deleteItemAsync(TEMP_TOKEN_KEY),
  clearCredentials: () => SecureStore.deleteItemAsync(CREDENTIALS_KEY),

  saveCredentials: async (email: string, password: string) => {
    const credentials = JSON.stringify({ email, password });
    await SecureStore.setItemAsync(CREDENTIALS_KEY, credentials);
  },

  getCredentials: async (): Promise<{ email: string; password: string } | null> => {
    const credentials = await SecureStore.getItemAsync(CREDENTIALS_KEY);
    if (!credentials) return null;
    try {
      return JSON.parse(credentials);
    } catch {
      return null;
    }
  },

  refreshToken: async () => {
    log('refreshToken:START');
    const refreshToken = await TokenManager.getRefreshToken();
    log('refreshToken:REFRESH_TOKEN', { refreshToken });
    if (!refreshToken) {
      log('refreshToken:NO_REFRESH_TOKEN');
      throw new Error('No refresh token');
    }

    log('refreshToken:POST', { endpoint: ENDPOINTS.refresh, refreshToken });
    const response = await axios.post(ENDPOINTS.refresh, { refreshToken });
    log('refreshToken:RESPONSE', response);
    if (!response.data.token) {
      log('refreshToken:FAIL_NO_TOKEN', response.data);
      throw new Error('Failed to refresh token');
    }

    log('refreshToken:SET_SESSION', { token: response.data.token, refreshToken: response.data.refreshToken });

    await TokenManager.setToken(response.data.token)
    await TokenManager.setRefreshToken(response.data.refreshToken);

    log('refreshToken:SUCCESS', { token: response.data.token });
    return response.data.token;
  },
};
