import { logMessage } from "@/libs/logger";
import { User, UserRole } from "@/modules/auth/types/user";
import { useUserStore } from "@/store";
import { useLoadAuthUserProfile } from "@/modules/auth/hooks/useAuthUser";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

const log = (msg: string, data?: any) =>
	console.log("useProfileNavigation", msg, data);

const PROFILE_NAVIGATION_TIMEOUT = 4000;
export const navigateByProfile = (
	profile: User,
	router: ReturnType<typeof useRouter>
) => {
	try {
		log(
			"Profile loaded, navigating based on role:",
			profile
		);
		if (profile.role === UserRole.SERVICE_PROVIDER) {
			log("Navigating to service provider home");
			router.dismissTo("/sp/home");
		} else if (profile.role === UserRole.SERVICE_USER) {
			log("Navigating to service user home");
			router.replace("/su/home");
		} else {
			log("Unknown role, navigating to auth");
			router.dismissTo("/auth");
		}
	} catch (e) {
		log("Navigation error, fallback to /auth", e);
		router.dismissTo("/auth");
	}
};

export const useProfileNavigation = (
	preferred_timeout: number
) => {
	const router = useRouter();
	const profile = useUserStore(s => s.profile);
	const loadProfileMutation = useLoadAuthUserProfile();
	const [isLoading, setIsLoading] = useState(true);
	// Initial load: await loadProfile and navigate immediately
	useEffect(() => {
		const init = async () => {
			try {
				// log('Checking if logged in');

				// const isLoggedIn = await AuthSessionService.isLoggedIn()
				// if(!isLoggedIn){
				//   log("Not logged; continuing")
				//   return;
				// }
				// setIsLoading(true);

				log("Attempting to loading user profile...");
				const loadedProfile = await loadProfileMutation.mutateAsync();

				if (!loadedProfile) throw new Error("No profile loaded");
				//profile loaded navigating
				//navigateByProfile(loadedProfile, router);
			} catch (error) {
				console.info("[useProfileNavigation] Error loading profile:", error);
			} finally {
				setIsLoading(false);
			}
		};

		init();
	}, []);

	// Subsequent updates: react to profile or error state
	useEffect(() => {
		const timeout = setTimeout(() => {
			if (profile) {
				navigateByProfile(profile, router);
				return;
			}

			if (!isLoading) {
				log(
					"No profile navigating to /auth - login/signup screens"
				);
				router.replace("/auth");
			}
		}, preferred_timeout);
		return () => clearTimeout(timeout);
	}, [profile, isLoading, router]);

	return { isLoading, profile };
};
