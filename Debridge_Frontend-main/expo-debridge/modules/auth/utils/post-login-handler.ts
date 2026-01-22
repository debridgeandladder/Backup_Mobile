import { router, useRouter } from "expo-router";
import { LoginResponse } from "../types/api-responses";
import { UserRole } from "../types/user";
import { useUserStore } from "@/store/user-store";
import { AuthService, AuthSessionService } from "../services";
import { PAGES } from "@/consts/pages";

/**
 * Handles post-login logic:
 * - Sets user profile in store
 * - Checks verification status
 * - Navigates to appropriate screen based on verification status
 *
 * Navigation logic (from useTempTokenNavigation reference):
 * - If email not verified -> /auth/email-verification
 * - If phone not verified -> /auth/phone-verification
 * - If account not active -> /auth/registration-complete
 * - If all verified -> navigate based on role
 */

export const handlePostLogin = async (
	loginResult: LoginResponse["data"],
	expectedRole: UserRole
	//router: ReturnType<typeof useRouter>
): Promise<void> => {
	const { user, refreshToken } = loginResult;
	const userStore = useUserStore.getState();

	try {
		const setUserProfile = userStore.setUserProfile;
		const roleText =
			expectedRole === UserRole.SERVICE_USER ? "User" : "Provider";

		// Check if user role matches expected role

		if (user.role !== expectedRole) {
			console.log("ROLE RECIVED:->", user.role, "Role expected=>", expectedRole);
			throw new Error(`Please login with a Service ${roleText} account!`);
		}

		// Set user profile in store
		// @ts-expect-error - user type may not match exactly
		setUserProfile(user);

		// Check verification status and navigate accordingly
		const { emailverified, phoneverified, is_active: isActive } = user;

		if (!emailverified) {
			// Email not verified - navigate to email verification
			router.replace(PAGES.AUTH_EMAIL_VERIFICATION);
			return;
		}

		if (!phoneverified) {
			// Phone not verified - navigate to phone verification
			router.replace(PAGES.AUTH_PHONE_VERIFICATION);
			return;
		}

		if (!isActive) {
			// Account not active - navigate to registration complete
			router.replace(PAGES.AUTH_REGISTRATION_COMPLETE);
			return;
		}

		// All verifications complete - navigate based on role
		if (
			user.role === UserRole.SERVICE_PROVIDER ||
			user.role === UserRole.SERVICE_USER
		) {
			router.replace(PAGES.HOME);
		} else {
			throw new Error("Please login with a valid Provider or User account!");
		}
	} catch (e) {
		await AuthService.logout();
		//rethrow error
		throw e;
	}
};
