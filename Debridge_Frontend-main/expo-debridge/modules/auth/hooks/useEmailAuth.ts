import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { AuthService } from '../services/auth-service';
import { UserRole } from '../types/user';
import { handlePostLogin } from '../utils/post-login-handler';
import { useLoadingOverlayStore, usePromptOverlayStore } from '@/store';
import { TokenManager } from '../services/token-manager';

interface LoginPayload {
  email?: string;
  phone_number?: string;
  password: string;
  rememberMe?: boolean;
}

/**
 * Hook for handling email authentication (login)
 */
export const useEmailAuth = () => {
    const router = useRouter();
    const { show: showLoading, hide: hideLoading } = useLoadingOverlayStore();
    const showPrompt = usePromptOverlayStore(s => s.show);

    const handleEmailLogin = useCallback(
        async (data: LoginPayload, expectedRole: UserRole) => {
            let success = false;
            try {
                console.log('[useEmailAuth] Login attempt with data:', data);
                showLoading('Signing you in...', 'Login');

                const loginPayload = {
                    password: data.password,
                    rememberMe: data.rememberMe ?? true,
                    role: expectedRole,
                    ...(data.email && { email: data.email }),
                    ...(data.phone_number && { phone_number: data.phone_number }),
                };

                // Use AuthService to login
                const loginResult = await AuthService.loginWithEmail(loginPayload);

                // Skirmish with backend - set role to expected role
                // TODO: Remove this once backend is fixed
                loginResult.user.role = expectedRole;

                console.log('[useEmailAuth] Login successful:', loginResult);

                // Save credentials for role switching
                const identifier = data.email || data.phone_number || '';
                await TokenManager.saveCredentials(identifier, data.password);
                // Handle post-login (verification checks, navigation, etc.)
                await handlePostLogin(loginResult, expectedRole);


                success = true;
            } catch (error) {
                console.error('[useEmailAuth] Login failed:', error);

                showPrompt(
                    'Login Failed',
                    error instanceof Error ? error.message : 'Login failed. Please check your credentials and try again.',
                    [{ text: 'OK', style: 'default' }],
                    'error'
                );

            } finally {
                hideLoading();
            }

            return success;
        },
        [router, showLoading, hideLoading, showPrompt]
    );

    return { handleEmailLogin };
};

