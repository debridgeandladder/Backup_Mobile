import apiClient from './api';
import endpoints from './endpoints';
import { AuthUser } from '../types';
import { USER_ROLES } from '../constants';
import { extractAxiosError } from '../lib/utils';
import tokenService from './tokenService';


interface LoginResponse {
  data: {
    user: AuthUser;
    token: string;
    refreshToken: string;
    status: string;
  }
}

export const authService = {
  async login(
    email: string,
    password: string,
    rememberMe: boolean = false
  ): Promise<{ user: AuthUser; accessToken: string }> {
    // Perform login and store tokens
    const { data } = await apiClient.post<LoginResponse>(endpoints.auth.login, {
      email,
      password,
      authProvider: 'email',
      role: 'admin'
    });

    if (data.data.user.role !== USER_ROLES.ADMIN) throw new Error('Please use a valid admin account')

    const accessToken = data.data.token
    const refreshToken = data.data.refreshToken


    if (!accessToken || !refreshToken) {
      throw new Error('Invalid login response: missing tokens');
    }

    tokenService.setRefreshToken(refreshToken, rememberMe);

    // Prefer returned user, otherwise fetch profile
    if (data.data.user) {
      return { user: data.data.user, accessToken };
    }

    const user = await apiClient.get(endpoints.users.me);
    return { user: user.data as AuthUser, accessToken };
  },

  async getProfile(): Promise<AuthUser> {
    const { data } = await apiClient.get(endpoints.users.me);
    return data;
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post(endpoints.auth.logout);
    } catch (e) {
      console.log('LOGOUTRROR', extractAxiosError(e))
    } finally {
      await tokenService.clearSession();
    }
  },

  async resetPassword(email: string): Promise<void> {
    const { data } = await apiClient.post(endpoints.auth.passwordResetRequest, { email });
    return data;
  },

};