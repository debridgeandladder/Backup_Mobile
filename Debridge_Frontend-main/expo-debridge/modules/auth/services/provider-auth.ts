import { ENDPOINTS } from '@/consts/endpoints';
import api from '@/libs/axios';
import { log } from '@/libs/logger';
import { LoginResponse, UserRole } from '../types';
import { AUTH_PROVIDERS_CONFIGS } from '../constants/auth-provider-config';


export const ProviderAuthService = {
	exchangeCodeForSession: async (
		providerName: string,
		code: string,
		role?: UserRole
	): Promise<LoginResponse['data']> => {
		log('exchangeCodeForSession:START', { providerName, code });
		const config = ProviderAuthService.getProviderConfig(providerName);
		const response = await api.get<LoginResponse>(ENDPOINTS.googleCallback(code, role));
		const resData = response.data.data;

		if (!resData.token) {
			throw new Error('No token received from backend');
		}

		log('exchangeCodeForSession:SUCCESS', resData);
		return resData;
	},

	getProviderConfig: (providerName: string) => {
		return AUTH_PROVIDERS_CONFIGS[providerName as keyof typeof AUTH_PROVIDERS_CONFIGS];
	},
};
