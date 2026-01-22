import { ENDPOINTS } from '@/consts/endpoints';
import api from '@/libs/axios';
import { log } from '@/libs/logger';
import { extractAxiosError } from '@/utils/extractAxiosError';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { AuthSessionService } from './auth-session';
import { LoginResponse, UserRole } from '../types';

WebBrowser.maybeCompleteAuthSession();

export const GoogleAuthService = {
	exchangeCodeForSession: async (code: string, role?: UserRole): Promise<LoginResponse['data']> => {
		log('exchangeCodeForSession:START', { code });

		const response = await api.get<LoginResponse>(ENDPOINTS.googleCallback(code, role));
		const resData = response.data.data;

		if (!resData.token) {
			throw new Error('No token received from backend');
		}

		await AuthSessionService.setSession(resData.token, resData.refreshToken);
		log('exchangeCodeForSession:SUCCESS', resData);
		return resData;
	},

	createAuthRequest: () => {
		return new AuthSession.AuthRequest({
			clientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID!,
			scopes: ['openid', 'profile', 'email'],
			redirectUri: AuthSession.makeRedirectUri({}),
		});
	},

	getDiscovery: (): AuthSession.DiscoveryDocument => ({
		authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
		tokenEndpoint: 'https://oauth2.googleapis.com/token',
		revocationEndpoint: 'https://oauth2.googleapis.com/revoke',
	}),
};


