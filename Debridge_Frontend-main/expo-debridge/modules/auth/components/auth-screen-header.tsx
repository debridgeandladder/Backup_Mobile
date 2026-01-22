import BridgexLogoSmall from "@/components/bridgex-logo-small";
import tw from "@/libs/twrnc";
import { FontAwesome, FontAwesome6 } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Animated from "react-native-reanimated";
import {
	usePrimaryColor,
	usePageRole,
} from "@/hooks/useThemeStyles";
import { useRouter, useSegments } from "expo-router";
import { UserRole } from "@/modules/auth/types";
import { useAuthStore } from "../store/auth-store";
import { USER_ROLES } from "@/consts";

const AuthScreenHeader = () => {
	const router = useRouter();
	const role = usePageRole();
	const primary = usePrimaryColor();
	const invertedPrimary = primary === "primary" ? "secondary" : "primary";
	const invertedRole =
		role === UserRole.SERVICE_USER
			? UserRole.SERVICE_PROVIDER
			: UserRole.SERVICE_USER;
	const invertedRoleText = role === UserRole.SERVICE_USER ? "Provider" : "User";

	const setNewUserInfo = useAuthStore((s) => s.setNewUserInfo);
	const roleSwitch = () => {
		setNewUserInfo({ role: invertedRole });
		router.replace(
			`/auth/auth?role=${role === UserRole.SERVICE_USER
				? UserRole.SERVICE_PROVIDER
				: UserRole.SERVICE_USER
			}`
		);
	};
	const canGoBack = router.canGoBack();
	const handleBackPress = () => {
		if (canGoBack) {
			router.back();
		} else {
			router.replace("/auth/role-select");
		}
	};

	const segments = useSegments();
	const currentPage = segments[segments.length - 1];
	const isOnAuthMainPage = currentPage === "auth";

	return (
		<Animated.View
			style={tw`container w-full relative rounded-b-3xl py-2 gap-4 items-center flex-row`}
		>
			<TouchableOpacity
				//style={tw`rounded-[10px] border-border-b-white/2.0 border-white border-t-2 flex-row h-[32px] w-[32px] centered `}
				style={tw`rounded-full absolute left-4 top-4 h-auto   centered flex-row`}
				onPress={handleBackPress}
			>
				<FontAwesome6
					name="chevron-left"
					size={18}
					color={tw.color(`${primary}`)}
					style={tw``}
				/>
				<Text style={tw`text-${primary} text-base font-medium`}>Back</Text>
			</TouchableOpacity>
			<View style={tw`flex-1 h-[50px] ppml-10 flex-row centered`}>
				<BridgexLogoSmall
					light
					hideImage={role === USER_ROLES.SERVICE_PROVIDER}
					showTitle={role === USER_ROLES.SERVICE_PROVIDER}
				/>
			</View>
			{isOnAuthMainPage && (
				<TouchableOpacity
					onPress={roleSwitch}
					style={tw`rounded-full absolute right-0 top-2 h-auto centered  flex-row`}
				>
					<View
						style={tw`flex-row items-center gap-2 px-2 pl-1.25 bg-${invertedPrimary}/50 rounded-l-full py-1`}
					>
						<View
							style={tw`centered text-white text-2xs font-medium border border-white rounded-full w-[20px] h-[20px]`}
						>
							<FontAwesome
								size={12}
								name={
									invertedRole === UserRole.SERVICE_PROVIDER ? "wrench" : "user"
								}
								color={tw.color("white")}
							/>
						</View>
						<View style={tw``}>
							<Text style={tw`text-white text-2xs font-medium`}>Switch</Text>
							<Text style={tw`text-white text-2xs font-medium`}>
								{invertedRoleText}
							</Text>
						</View>
						<FontAwesome6
							name="chevron-right"
							size={18}
							color={tw.color("white")}
							style={tw`ml-[-2px]`}
						/>
					</View>
				</TouchableOpacity>
			)}
		</Animated.View>
	);
};

export default AuthScreenHeader;
