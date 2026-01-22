import { Hr } from '@/components';
import { IMAGES } from '@/consts/images';
import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store/theme-store';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { usePrimaryColor } from "@/hooks/useThemeStyles";
import { useLocalSearchParams } from 'expo-router';
import { UserRole } from '../types';
import { useAuthStore } from '../store/auth-store';
import { AUTH_PROVIDERS as providers } from '../constants';


interface AuthFooterProps {
	topText: string;
	bottomText: string;
	linkText: string;
	url: string;
	onProviderPress: (provider: typeof providers[number]['name']) => void;
}

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export const AuthFooter = ({ topText, bottomText, linkText, url, onProviderPress }: AuthFooterProps) => {
	const theme = useThemeStr();
	//const role = useAuthStore(s => s.newUserInfo?.role) || useLocalSearchParams().role as UserRole || UserRole.SERVICE_USER;
	const primary = usePrimaryColor();
	return (
		<Animated.View entering={FadeInDown.delay(200)} style={tw`items-center gap-4 py-3`}>
			<View style={tw`flex-row items-center gap-3.5`}>
				<Hr style={tw`h-px flex-1 bg-soft-${theme}`} />
				<Text style={tw`text-${primary}-${theme} text-sm+ font-normal`}>{topText}</Text>
				<Hr style={tw`h-px flex-1 bg-soft-${theme}`} />
			</View>
			<Animated.View
				entering={FadeInDown.duration(500).delay(500)}
				style={tw`flex-row gap-3 h-[58px]`}>
				{providers.map((provider, i) => (
					<AnimatedTouchableOpacity
						key={provider.name}
						onPress={() => onProviderPress(provider.name)}
						style={tw`p-2 rounded-xl flex-1 centered border border-soft-${theme} bg-transparent overflow-hidden`}
					>
						<View style={tw`items-center gap-1`}>
							<Image
								source={provider.image}
								style={tw`w-5 h-5`}
								resizeMode="contain"
							/>
						</View>
					</AnimatedTouchableOpacity>
				))}
			</Animated.View>

			{/* <Animated.View
        entering={FadeInUp.delay(1000)}
        style={tw`flex-row items-center gap-1`}>
        <Text style={tw`text-paragraph-${theme} font-normal text-paragraph-${theme} text-sm`}>{bottomText}</Text>
        <Link href={url as any} asChild>
          <Text style={tw`text-${primary}-${theme} text-sm+ font-semibold `}>{linkText}</Text>
        </Link>
      </Animated.View> */}
		</Animated.View>
	);
}; 
