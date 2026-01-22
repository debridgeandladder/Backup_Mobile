import { IMAGES } from '@/shared/libs';
import { DiscoveryDocument } from 'expo-auth-session';

interface ProviderConfig {
	name: string;
	clientId: string;
	scopes: string[];
	discovery: DiscoveryDocument;
}

export const AUTH_PROVIDERS: { name: string, image: any, text: string }[] = [
	{
		name: 'facebook',
		image: IMAGES.facebookLogo,
		text: 'Facebook',
	},
	{
		name: 'google',
		image: IMAGES.googleLogo,
		text: 'Google',
	},
	{
		name: 'apple',
		image: IMAGES.appleLogo,
		text: 'Apple',
	},
] as const;

type AuthProviderName = typeof AUTH_PROVIDERS[number]['name'];

export const AUTH_PROVIDERS_CONFIGS: Partial<Record<AuthProviderName, ProviderConfig>> = {
	google: {
		name: 'google',
		clientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID!,
		scopes: ['openid', 'profile', 'email'],
		discovery: {
			authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
			tokenEndpoint: 'https://oauth2.googleapis.com/token',
			revocationEndpoint: 'https://oauth2.googleapis.com/revoke',
		},
	},
	//more providers here
};


