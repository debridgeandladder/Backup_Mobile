import BgGradient from "@/components/bg-gradient";
import AnimatedLogo from "@/components/debridge-animated-main";
import tw from "@/libs/twrnc";
import { useProfileNavigation } from "@/modules/auth/hooks";
import { UserRole } from "@/modules/auth/types";
import { useThemeStrs } from "@/store/theme-store";
import { ActivityIndicator, View } from "react-native";
import Animated, { FadeIn, FadeInDown, FadeOut } from "react-native-reanimated";

export default function IndexScreen() {
	useProfileNavigation(4000);
	const { theme3 } = useThemeStrs();

	// return <Redirect href="/auth/role-select" />;
	return (
		<View style={tw`flex-1 centered gap-10`}>
			<BgGradient role={UserRole.SERVICE_USER} />
			<Animated.View entering={FadeIn} style={tw``}>
				<AnimatedLogo light typewriter showTagline />
			</Animated.View>
			<Animated.View
				entering={FadeInDown.duration(500).delay(2000)}
				exiting={FadeOut}
				style={tw`items-center absolute bottom-20 justify-center`}
			>
				<ActivityIndicator size="large" color={tw.color("black/60")} />
			</Animated.View>
		</View>
	);
}
