import { useCallback, useEffect, useState } from 'react';
import { useWebViewBottomSheetStore } from '@/store/webview-bottom-sheet-store';
import { AUTH_PROVIDERS_CONFIGS } from '../constants/auth-provider-config';
import { handlePostLogin } from '../utils/post-login-handler';
import { useLoadingOverlayStore, usePromptOverlayStore } from '@/store';
import { UserRole } from '../types/user';
import { LoginResponse } from '../types';
import { ProviderAuthService } from '../services/provider-auth';
import { makeRedirectUri, useAuthRequest, AuthSessionResult } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';

WebBrowser.maybeCompleteAuthSession();

const REDIRECT_URI = "https://auth.expo.io/@manueldiamond/expo-debridge"

makeRedirectUri({
	scheme: 'expo-debridge',
});

export const useProviderAuth = () => {
	const { show: showLoading, hide: hideLoading } = useLoadingOverlayStore();
	const showPrompt = usePromptOverlayStore((s) => s.show);
	const showWebView = useWebViewBottomSheetStore((s) => s.show);
	const hideWebView = useWebViewBottomSheetStore((s) => s.hide);

	const [pendingProvider, setPendingProvider] = useState<string | null>(null);
	const [pendingRole, setPendingRole] = useState<UserRole | undefined>(undefined);

	const [request, response, promptAsync] = useAuthRequest(
		{
			clientId: AUTH_PROVIDERS_CONFIGS.google?.clientId ?? '',
			scopes: AUTH_PROVIDERS_CONFIGS.google?.scopes ?? [],
			redirectUri: REDIRECT_URI,
		},
		AUTH_PROVIDERS_CONFIGS.google?.discovery ?? null
	);

	const exchangeCode = useCallback(
		async (code: string, provider: string, role: UserRole | undefined) => {
			showLoading('Please wait...');

			try {
				const authResult = await ProviderAuthService.exchangeCodeForSession(provider, code, role);
				const expectedRole = role || authResult.user.role;
				await handlePostLogin(authResult, expectedRole);
			} catch (error) {
				console.error('[useProviderAuth] Auth error:', error);
				const errorMessage =
					error instanceof Error
						? error.message
						: (role ? 'Signup failed. Please try again.' : 'Login failed. Please try again.');

				showPrompt(role ? 'Signup Error!' : 'Login Failed', errorMessage, [{ text: 'OK', style: 'default' }], 'error');
			} finally {
				hideLoading();
			}
		},
		[showLoading, hideLoading, showPrompt]
	);

	useEffect(() => {
		const handleResponse = async () => {
			if (!response || !pendingProvider) return;

			if (response.type === 'success') {
				const { code } = response.params;
				if (code) {
					await exchangeCode(code, pendingProvider, pendingRole);
				}
			} else if (response.type === 'error') {
				hideLoading();
				const errorMessage = pendingRole
					? 'Signup failed. Please try again.'
					: 'Login failed. Please try again.';

				showPrompt(pendingRole ? 'Signup Error!' : 'Login Failed', errorMessage, [{ text: 'OK', style: 'default' }], 'error');
			}

			setPendingProvider(null);
			setPendingRole(undefined);
		};

		handleResponse();
	}, [response, pendingProvider, pendingRole, exchangeCode, hideLoading, showPrompt]);

	const handleProviderAuth = useCallback(
		async (selectedProvider: string, userRole: UserRole) => {
			const providerName = selectedProvider;
			const providerConfig = AUTH_PROVIDERS_CONFIGS[providerName as keyof typeof AUTH_PROVIDERS_CONFIGS];

			if (!providerConfig) {
				showPrompt(
					'Coming Soon',
					`${selectedProvider?.at(0)?.toUpperCase()}${selectedProvider.slice(1)} is not configured. Please use another provider.`,
					[{ text: 'OK', style: 'default' }]
				);
				return;
			}

			setPendingProvider(providerName);
			setPendingRole(userRole);

			await promptAsync();
		},
		[showPrompt, promptAsync]
	);

	return { handleProviderAuth };
};
