import { useAuthStore } from "@/modules/auth/store/auth-store";
import { UserRole } from "@/modules/auth/types";
import { useThemeStrs } from "@/store/theme-store";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { Platform, Text, TouchableOpacity, View } from "react-native";
import tw from "@/libs/twrnc";
import { useMemo } from "react";
import { LinearGradient } from "expo-linear-gradient";

interface RoleButtonProps {
	role: UserRole;
	title: string;
	desc: string;
	icon: string;
	style?: string;
	iconRight?: boolean;
	onPress: () => void;
}

export const RoleButton = ({
	role,
	style,
	title,
	desc,
	icon,
	iconRight,
	onPress,
}: RoleButtonProps) => {
	const setNewUserInfo = useAuthStore((s) => s.setNewUserInfo);
	const { theme } = useThemeStrs();

	const mainContainerStyle = useMemo(
		() =>
			tw.style(
				false && role === UserRole.SERVICE_PROVIDER
					? "bg-transparent border-[4px]"
					: "bg-white shadow-xl border-[0.2px]",
				`rounded-[40px]`,
				`border-${"primary"}`,
				Platform.OS === "android"
					? `shadow-${"primary"}/40`
					: `shadow-${"primary"}`,
				` flex-row gap-4 centered `,
				style
			),
		[]
	);

	return (
		<TouchableOpacity style={mainContainerStyle} onPress={onPress}>
			<View
				style={[
					mainContainerStyle,
					tw.style(
						"p-4 px-6 overflow-hidden w-full h-full flex-row items-center",
						role === UserRole.SERVICE_USER && "bg-white"
					),
				]}
			>
				{role === UserRole.SERVICE_PROVIDER && false && (
					<LinearGradient
						colors={["#ffffff22", "#fff"]}
						end={{ x: 0.5, y: 1 }}
						style={tw`w-[200%] h-[130%] absolute top-0 left-0`}
					/>
				)}

				{!iconRight && (
					<FontAwesome
						name={icon as any}
						size={36}
						color={tw.color(`${"primary"}-${theme}/70 `)}
					/>
				)}
				<View
					style={tw.style(
						"flex-1 gap-1 overflow-hidden",
						iconRight ? "items-end" : "items-start"
					)}
				>
					<Text
						numberOfLines={1}
						lineBreakMode="clip"
						style={tw.style(
							`text-${"primary"} wrap-none text-xl font-semibold`,
							iconRight ? "text-right" : "text-left"
						)}
					>
						{title}
					</Text>
					<Text
						numberOfLines={2}
						lineBreakMode="clip"
						style={tw.style(
							"text-sub-paragraph-light/80 none text-sm font-medium",
							iconRight ? "text-right" : "text-left"
						)}
					>
						{desc + "\n"}
					</Text>
				</View>
				{iconRight && (
					<MaterialIcons
						name={icon as any}
						size={40}
						color={tw.color(`${"primary"}-${theme} `)}
					/>
				)}
			</View>
		</TouchableOpacity>
	);
};
