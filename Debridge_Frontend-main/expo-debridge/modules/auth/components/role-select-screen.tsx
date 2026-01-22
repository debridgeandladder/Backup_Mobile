import { useFirstSignup } from "@/modules/auth/hooks";
import { UserRole } from "@/modules/auth/types";
import { useThemeStrs } from "@/store/theme-store";
import { router, useRouter } from "expo-router";
import {
	useEffect,
	useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BgGradient from "@/components/bg-gradient";
import { BridgeXLogo } from "@/components/bridgex-logo";
import tw from "@/libs/twrnc";
import Animated, { FadeInDown, FadeInLeft, FadeInRight } from "react-native-reanimated";
import { RoleButton } from "./role-button";
import CustomBottomSheetModal from "@/shared/components/custom-bottom-sheet-modal";
import { OnboardingView } from "./onboarding-view";
import { ROLE_BUTTON_DESC } from "../constants";

export const RoleSelectScreen = () => {
	const { theme } = useThemeStrs();
	const { data: isFirstSignup } = useFirstSignup();
	const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.SERVICE_USER);
	const [isOnboardingVisible, setIsOnboardingVisible] = useState(false);

	const router = useRouter();
	const navigateToRoleAuth = (role: UserRole) => {
		setIsOnboardingVisible(false);
		router.push(`/auth/${!isFirstSignup ? "login" : "signup"}?role=${role}`);
	};
	useEffect(() => {
		router.prefetch(`/auth/${!isFirstSignup ? "login" : "signup"}?role=${selectedRole}`);
	}, [UserRole])

	const handleRoleButtonPress = (role: UserRole) => {
		//if(!isFirstSignup) navigateToRoleAuth(role);
		setSelectedRole(role);
		setIsOnboardingVisible(true);
	};

	return (
		<View style={tw`flex-1`}>
			<BgGradient role={UserRole.SERVICE_USER} />
			<SafeAreaView
				edges={{ bottom: "maximum", top: "maximum" }}
				style={tw`container flex-1`}
			>
				<BridgeXLogo
					role={UserRole.SERVICE_USER}
					style={tw`mx-auto h-[200px] w-[50%]`}
				/>

				<View style={tw`flex-1`}>
					<View style={tw`gap-4 container flex-1 centered pt-5 w-full`}>
						<Animated.Text
							entering={FadeInDown.duration(1000).delay(400)}
							style={tw`text-[2rem] text-center py-4 font-bold mb-6 text-paragraph-${theme} `}
						>
							Who are you?
						</Animated.Text>

						<Animated.View style={[tw`w-full gap-4 `]}>
							<Animated.View
								entering={FadeInRight.springify().damping(100).delay(1100)}
								style={tw`w-full`}
							>
								<RoleButton
									title="Service User"
									desc={ROLE_BUTTON_DESC[UserRole.SERVICE_USER]}
									role={UserRole.SERVICE_USER}
									icon={"user"}
									onPress={() => handleRoleButtonPress(UserRole.SERVICE_USER)}
								/>
							</Animated.View>
							<Animated.View
								entering={FadeInLeft.springify().damping(100).delay(1140)}
								style={tw`w-full`}
							>
								<RoleButton
									title="Service Provider"
									desc={ROLE_BUTTON_DESC[UserRole.SERVICE_PROVIDER]}
									role={UserRole.SERVICE_PROVIDER}
									icon={"wrench"}
									onPress={() => handleRoleButtonPress(UserRole.SERVICE_PROVIDER)}
								/>
							</Animated.View>
						</Animated.View>
					</View>
				</View>
			</SafeAreaView>

			<CustomBottomSheetModal
				visible={Boolean(isOnboardingVisible && selectedRole)}
				onClose={() => setIsOnboardingVisible(false)}
				snapPoints={["85%"]}
			>
				<OnboardingView
					role={selectedRole}
					onComplete={() => {
						setIsOnboardingVisible(false);
						navigateToRoleAuth(selectedRole);
					}}
				/>
			</CustomBottomSheetModal>
		</View>
	);
};
