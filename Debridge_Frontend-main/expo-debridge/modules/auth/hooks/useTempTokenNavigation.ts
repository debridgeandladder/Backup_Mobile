import { useLoadingOverlayStore } from '@/store';
import { usePathname, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { AuthService, TokenManager } from '../services';
import { UserRoleStorage } from '../services/user-role-storage';
import { useAuthStore } from '../store/auth-store';

// Routes where we don't want to check temp token navigation
const IGNORED_ROUTES = [
	'/auth/email-verification',
	'/auth/phone-verification',
	'/auth/registration-complete',
	'/auth/profile',
	'/auth/login',
	'/auth/forgot-password',
	'/auth/reset-password',
	'/auth/password-changed',
	'/auth/index',
];

export const useTempTokenNavigation = () => {
	const router = useRouter();
	const pathname = usePathname();
	const setNewUserInfo = useAuthStore(s => s.setNewUserInfo);
	const { show: showLoading, hide: hideLoading } = useLoadingOverlayStore();

	useEffect(() => {
		const checkTempTokenAndNavigate = async () => {
			try {
				// Check if current route should be ignored
				if (IGNORED_ROUTES.includes(pathname)) {
					console.log('[useTempTokenNavigation] Ignoring route:', pathname);
					hideLoading()
					return
				}

				console.log('[useTempTokenNavigation] Checking for temp token on route:', pathname);
				const tempToken = await TokenManager.getTempToken();

				if (!tempToken) {
					console.log('[useTempTokenNavigation] No temp token found, staying on current route');
					return;
				}

				// Show loading overlay since we found a temp token
				showLoading('Resuming Last Signup');

				console.log('[useTempTokenNavigation] Temp token found, fetching unverified profile...');
				const unverifiedProfile = await AuthService.getUnverifiedProfile();

				console.log('[useTempTokenNavigation] Unverified profile received:', unverifiedProfile);

				const savedRole = await UserRoleStorage.getRole();

				// Populate signup context with user info
				setNewUserInfo({
					id: unverifiedProfile.user.id,
					email: unverifiedProfile.user.email,
					full_name: unverifiedProfile.user.full_name,
					provider: 'email',
					role: savedRole || undefined,
					phone_number: unverifiedProfile.user.phone_number || undefined,
					profile_image_url: unverifiedProfile.user.profile_image_url || undefined,
					...unverifiedProfile.verificationStatus
				});


				// Navigate based on verification status
				const { emailverified, phoneverified, isActive } = unverifiedProfile.verificationStatus;
				console.log('[useTempTokenNavigation] Verification status:', { emailverified, phoneverified, isActive });
				if (!emailverified) {
					//console.log('[useTempTokenNavigation] Email not verified, calling verifyEmail...');
					//await AuthService.verifyEmail(unverifiedProfile.user.id, '');
					console.log('[useTempTokenNavigation] Navigating to email verification');
					router.replace('/auth/email-verification');
				} else if (!phoneverified) {
					console.log('[useTempTokenNavigation] Phone not verified, navigating to phone verification');
					router.replace('/auth/phone-verification');
				} else if (!isActive) {
					console.log('[useTempTokenNavigation] Account not active, navigating to registration complete');
					router.replace('/auth/registration-complete');
				} else {
					console.log('[useTempTokenNavigation] All verifications complete, clearing temp token');
					await TokenManager.clearTempToken();
					// Navigate to main app or profile
					router.replace('/home');
				}

				hideLoading();
			} catch (error) {
				console.error('[useTempTokenNavigation] Error checking temp token:', error);
				hideLoading();
				// If there's an error, clear the temp token and stay on current route
				await TokenManager.clearTempToken()
			}

			return hideLoading
		};

		checkTempTokenAndNavigate();
	}, []);
}; 
