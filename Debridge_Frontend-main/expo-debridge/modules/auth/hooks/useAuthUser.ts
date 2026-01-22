import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useUserStore } from '@/store/user-store';
import { AuthService } from '@/modules/auth/services';
import { TokenManager } from '@/modules/auth/services/token-manager';
import { UserRole } from '@/modules/auth/types';
import { router } from 'expo-router';
import { PAGES } from '@/consts/pages';
import { showToast } from '@/libs/toast';

const setUserProfile = useUserStore.getState().setUserProfile;
const setIsProfileLoading = useUserStore.getState().setIsProfileLoading;
const clearProfile = useUserStore.getState().clearProfile;
const get = useUserStore.getState;

const loadAuthUserProfile = async () => {
	setIsProfileLoading(true);
	try {
		const apiProfile: any = await AuthService.getProfile();
		setUserProfile(apiProfile);
		return apiProfile;
	} catch (error) {
		clearProfile();
		return null;
	} finally {
		setIsProfileLoading(false);
	}
};

const logoutAuthUser = async () => {
	try {
		setIsProfileLoading(true);
		await AuthService.logout();
		await TokenManager.clearCredentials();
		clearProfile();
	} catch (error) {
	} finally {
		setIsProfileLoading(false);
	}
};

const switchAuthUserRole = async () => {
	setIsProfileLoading(true);
	const currentProfile = get().profile;
	if (!currentProfile) return;

	const currentRole = currentProfile.role;
	const oppositeRole = currentRole === UserRole.SERVICE_PROVIDER
		? UserRole.SERVICE_USER
		: UserRole.SERVICE_PROVIDER;

	try {
		const credentials = await TokenManager.getCredentials();
		if (!credentials) throw new Error('No stored credentials');

		await AuthService.logout();
		await AuthService.loginWithEmail({
			email: credentials.email,
			password: credentials.password,
			role: oppositeRole,
			rememberMe: true,
			authProvider: 'email'
		});

		await loadAuthUserProfile();
		router.replace(PAGES.HOME);
	} catch (error) {
		console.error('Role switch failed:', error);
		await logoutAuthUser();

		showToast({
			type: 'error',
			text1: 'Role Switch Failed',
			text2: 'Please log in again'
		});
	} finally {
		if (get().profile === null) {
			setUserProfile(currentProfile);
			setIsProfileLoading(false);
		}
	}
};

export const useLoadAuthUserProfile = () => {
	const queryClient = useQueryClient();
  
	return useMutation({
		mutationFn: loadAuthUserProfile,
		onSuccess: (data) => {
			queryClient.setQueryData(['authUser'], data);
		},
	});
};

export const useLogoutAuthUser = () => {
	const queryClient = useQueryClient();
  
	return useMutation({
		mutationFn: logoutAuthUser,
		onSuccess: () => {
			queryClient.clear();
		},
	});
};

export const useSwitchAuthUserRole = () => {
	return useMutation({
		mutationFn: switchAuthUserRole,
	});
};
