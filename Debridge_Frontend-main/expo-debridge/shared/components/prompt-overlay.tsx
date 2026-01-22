import tw from '@/libs/twrnc';
import { usePromptOverlayStore } from '@/store';
import { useThemeStrs } from '@/store/theme-store';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { usePathname } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeOut, ZoomIn } from 'react-native-reanimated';
import { useDynamcicColors } from '@/hooks/useThemeStyles';

export const PromptOverlay: React.FC = () => {
	const { theme, theme2 } = useThemeStrs();
	const { primary: primaryColor, heading: headingColor } = useDynamcicColors();
	const { width, height } = useWindowDimensions();

	const visible = usePromptOverlayStore(s => s.visible);
	const title = usePromptOverlayStore(s => s.title);
	const message = usePromptOverlayStore(s => s.message);
	let buttons = usePromptOverlayStore(s => s.buttons);
	const hide = usePromptOverlayStore(s => s.hide);
	//const preventHide = usePromptOverlayStore(s => s.preventHide);
	const mode = usePromptOverlayStore(s => s.mode);

	const pathname = usePathname();

	//const hide = () => hideFn();

	// Hide prompt overlay when route changes
	useEffect(() => {
		//if (preventHide) return;
		if (!visible) return;
		const t = setTimeout(hide, 500);
		return () => clearTimeout(t);
	}, [pathname, hide]);

	const handleButtonPress = (button: any) => {
		if (button.onPress && typeof button.onPress === 'function')
			setTimeout(button.onPress, 100);

		if (button.preventHideOnPress) return;

		hide();
	};
	const isError = mode === 'error';
	const isSuccess = mode === 'success';

	const borderColor = `border-soft-${theme}/20`;
	const modeColors: any = {
		error: "error-light/5",
		success: "success-light/5",
	}

	const modeColor = modeColors[mode];

	if (!visible) return null;
	if (!buttons || buttons.length === 0) {
		buttons = [{ text: 'OK' }]
	}
	return (
		(
			<Animated.View
				entering={FadeIn.duration(300)}
				exiting={FadeOut.duration(100)}
				style={[
					tw`bg-black/60 absolute left-0 top-0 justify-center items-center z-50 w-full h-full`,
				]}
			>

				<View style={tw`flex-1 justify-center w-full items-center container`}>
					<Animated.View
						entering={ZoomIn.duration(200)}
						exiting={FadeOut.duration(100)}
						style={tw`bg-page-${theme} container rounded-[30px] overflow-hidden w-full shadow-xl`}
					>
						{modeColor && <LinearGradient
							colors={[tw.color(modeColor)!, tw.color(`bg-page-${theme}`) + '00'!]}
							style={tw`absolute -z-10 top-0 w-[120%] h-[100px]`}
						/>}
						{/* Header */}
						<View style={tw`py-6 border-b ${borderColor} flex-row items-center justify-center`}>
							{isError && (
								<MaterialIcons name="error" size={36} color={tw.color('red-800/20') || '#f87171'} style={tw`absolute left-0 top-5`} />
							)}
							<View style={tw``}>{typeof title === 'string' ? (
								<Text style={tw.style(`text-${headingColor}-${theme2} text-lg font-semibold text-center`,
									isError && 'text-red-900',
								)}>
									{title}
								</Text>
							) : (
								title as React.ReactNode
							)}</View>
						</View>

						{/* Body */}
						{message && (
							<View style={tw`px-6 pb-6 pt-2`}>
								{typeof message === 'string' ? (
									<Text style={tw`text-paragraph-${theme2} text-base mt-2 text-center`}>
										{message}
									</Text>
								) : (
									message as React.ReactNode
								)}
							</View>
						)}

						{/* Buttons */}
						<View style={tw`${borderColor} w-full gap-2  mt-2 mb-6 flex-row centered`}>
							{buttons.map((button, index) => button && (
								<TouchableOpacity
									key={index}
									style={tw.style(`px-6 py-2 bg-card-${theme} flex-1 rounded-full border-r ${borderColor} `,
										(index === buttons.length - 1) && 'border-r-0',
										//bgcolor based on button style
										(button.style === 'destructive' && `bg-error-${theme}/10`),
										(button.style === 'cancel' && `bg-error-${theme}/10`),
										(button.style === 'primary' && `bg-primary2-${theme}/10`),
										(button.style === 'default' && `bg-card-${theme}`)
									)}
									onPress={() => handleButtonPress(button)}
								>
									<Text
										style={tw.style(
											'text-center text-sm font-medium',
											(button.style === 'destructive' && `text-error-${theme}`),
											(button.style === 'cancel' && `text-error-${theme}`),
											(button.style === 'primary' && `text-primary2-${theme} font-semibold`),
											(button.style === 'default' && `text-paragraph-${theme2}`),
										)}
									>
										{button.text}
									</Text>
								</TouchableOpacity>
							))}
						</View>

					</Animated.View>
				</View>

			</Animated.View>
		)
	);
}; 
