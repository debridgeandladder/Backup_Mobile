import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store';
import { usePageDataStore } from '@/store/page-data-store';
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Style } from 'twrnc';
import { UserRole } from '../types';
import { BridgexDot } from '@/components/bridgex-dot';
import { usePrimaryColor, useHeadingColor } from "@/hooks/useThemeStyles";

interface AuthHeaderProps {
	title: string;
	subtitle?: string;
	centered?: boolean;
	subtitleStyle?: Style;
	role?: UserRole
}

export const AuthHeader = ({ subtitleStyle, title, subtitle, centered = false, role }: AuthHeaderProps) => {
	const setPageTitle = usePageDataStore(s => s.setTitle)
	useEffect(() => {
		if (title) {
			setPageTitle(title);
		}
	}, [title]);

	//const scrollY = usePageDataStore(s => s.scrollY);

	/*
      
	const animatedStyle = useAnimatedStyle(() => {
	  if(!scrollY) return{};
      
	  const scale = interpolate(scrollY.value,[0,50],[1,0.5])
	  const opacity= interpolate(scrollY.value,[0,50],[1,0])
	  console.log(scrollY.value)
	  return {
	    transform: [{ scale }],
	    opacity,
	  };
	});
      
	 */
	const theme = useThemeStr()
	//const primary = usePrimaryColor(role);
	const heading = useHeadingColor(role);
	return (
		<View style={tw.style('mb-2', centered && 'items-center')}>
			<View style={tw`flex-row items-center mb-4 gap-2`}>
				{role && <BridgexDot role={role} dark icon />}
				<Animated.Text style={[
					tw.style(`text-xl font-bold-2 text-${heading}-${theme}`, centered && 'text-center'),
					//animatedStyle
				]}>
					{title}
				</Animated.Text>


			</View>
			{subtitle && (
				<Text style={[tw.style(`leading-[1.5] mb-7 text-base font-normal text-paragraph-${theme}`, centered && 'text-center'), subtitleStyle]}>
					{subtitle}
				</Text>
			)}
		</View>
	);
}; 
