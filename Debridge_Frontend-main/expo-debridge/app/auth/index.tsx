import { Button, TypeWriter } from '@/components';
import BgGradient from '@/components/bg-gradient';
import BridgexLogoSmall from '@/components/bridgex-logo-small';
import { TypeWriterText } from '@/components/typewriter';
import { USER_ROLES } from '@/consts';
import tw from '@/libs/twrnc';
import { TokenManager } from '@/modules/auth/services';
import { UserRoleStorage } from '@/modules/auth/services/user-role-storage';
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { useThemeStrs } from '@/store/theme-store';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Animated, { FadeInRight, useAnimatedStyle, useSharedValue, withSpring, ZoomIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const welcomeTexts = [
	{ display: "Trusted marketplace", fontSize: 20, cycleDelay: 2000 },
	{ display: "Connecting Nigeria", fontSize: 20, cycleDelay: 2000 },
	{ display: "Quality services", fontSize: 20, cycleDelay: 2000 },
	{ display: "Full service transparency", fontSize: 18, cycleDelay: 2000 },
	{ display: "BridgeX", fontSize: 48, speed: 110, style: "font-extrabold spacing-[150%]", cycleDelay: 10500 }
] as TypeWriterText[];

export default function EntryScreen() {
	const router = useRouter();
	const { theme } = useThemeStrs();
	const handleGetStarted = () => router.push('/auth/role-select')

	const vw = useWindowDimensions().width
	const animatedGetStartedWidth = useSharedValue(120);
	const animatedGetStartedScale = useSharedValue(0);
	const animatedGetStartedStyle = useAnimatedStyle(() => ({
		width: animatedGetStartedWidth.value,
		transform: [{ scale: animatedGetStartedScale.value }]

	}))
	useEffect(() => {
		animatedGetStartedScale.value = withSpring(1.2, { damping: 60, stiffness: 400, },
			() => {
				animatedGetStartedWidth.value = withSpring(vw - 40)
				animatedGetStartedScale.value = withSpring(1, { damping: 100 })
			}
		)

	}, [])

	const setNewUserInfo = useAuthStore(s => s.setNewUserInfo)
	useEffect(() => {
		UserRoleStorage.clearRole();
		router.setParams({ role: USER_ROLES.SERVICE_USER })
		setNewUserInfo({ role: USER_ROLES.SERVICE_USER })
	}, []);

	return (


		<View style={tw`flex-1`}>
			<BgGradient role={USER_ROLES.SERVICE_USER} />
			<SafeAreaView edges={{ bottom: 'maximum', top: 'maximum' }} style={tw`container gap-6 w-full centered flex-1 tracking-[200] letter-[43] spacing-[20] spacing`}>
				{/* TypeWriter welcome message */}
				<View style={tw`gap-5 justify-end mb-4 flex-1`}>
					<BridgexLogoSmall forceRole={USER_ROLES.SERVICE_USER} />
					<TypeWriter loop
						speed={60}
						fontSize={20}
						cycleDelay={2000}
						texts={welcomeTexts}
						showCursor
						style={tw`text-xl font-semibold text-black text-center`}
					/>
				</View>
				<Animated.View
					style={[tw`flex-1 items-center justify-end mb-12 px-6`,
						animatedGetStartedStyle
					]}>
					<Button
						forcedRole={USER_ROLES.SERVICE_USER}
						onPress={handleGetStarted}
						style={tw`border-[1.55px] border-primary/50 rounded-full p-2.5`}
						text={(textColor) => (
							<View style={tw`flex-row centered`} >
								<Animated.Text
									entering={FadeInRight.delay(1300)}
									style={tw`${textColor} text-center flex-1 ml-4 font-medium text-xl`} numberOfLines={1}>
									Get Started
								</Animated.Text>
								<Animated.View
									entering={ZoomIn.delay(500).duration(800)}
									style={tw`bg-primary/20 rounded-full p-3 centered`}>
									<Ionicons name="arrow-forward" size={24} color={tw.color(textColor.replace('text-', ''))} />
								</Animated.View>
							</View >
						)}
					/>
				</Animated.View>
			</SafeAreaView>
		</View >
	);

}














