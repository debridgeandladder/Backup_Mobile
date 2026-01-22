import tw from "@/libs/twrnc";
import { useThemeStrs } from "@/store/theme-store";
import React, { ReactNode } from "react";
import { ActivityIndicator, GestureResponderEvent, Text, TouchableOpacity } from "react-native";
import { Style } from "twrnc";
import { usePrimaryColor, useHeadingColor } from "@/hooks/useThemeStyles";
import { UserRole } from "@/modules/auth/types";

type ButtonProps = {
	text?: string | React.ReactNode | ((textColor: string, bgColor: string | undefined) => ReactNode);
	onPress?: (event: GestureResponderEvent) => void;
	children?: React.ReactNode;
	type?: 'normal' | 'primary' | 'ghost' | 'dark' | 'bordered';
	pill?: boolean;
	style?: Style;
	textStyle?: Style;
	loading?: boolean;
	small?: boolean;
	disabled?: boolean;
	forcedRole?: UserRole;
};

const Button = ({
	textStyle,
	loading,
	style,
	children,
	text,
	onPress,
	type = 'normal',
	pill = false,
	small,
	disabled = false,
	forcedRole,
}: ButtonProps) => {
	const { theme, theme3 } = useThemeStrs()
	const primary = usePrimaryColor(forcedRole)
	const heading = useHeadingColor(forcedRole)

	// Determine background color
	let bgColorStyle: string | undefined;
	if (type === 'ghost') {
		bgColorStyle = 'bg-transparent';
	} else if (type === 'normal') {
		bgColorStyle = `bg-white/90`;
	} else if (type === 'primary') {
		bgColorStyle = `bg-${primary}-${theme}`;
	} else if (type === 'dark') {
		bgColorStyle = `bg-card-${theme}`;
	}

	// Determine text color
	let textColorStyle: string;
	if (type === 'ghost' || type === 'dark') {
		textColorStyle = `text-paragraph-${theme}`;
	} else if (type === 'primary') {
		textColorStyle = `text-${heading}-${theme3}`;
	} else {
		textColorStyle = theme === 'dark' ? `text-${primary}-dark` : `text-${primary}`;
	}

	return (
		<TouchableOpacity
			style={[
				tw.style(
					'flex flex-row px-6 centered',
					bgColorStyle,
					pill ? 'rounded-full py-[18px]' : 'py-2.5 rounded-lg',
					small && 'py-2',
					type === 'bordered' && 'border',
					type === 'bordered' && `border-${disabled ? 'gray-400' : primary}`,
					disabled && 'opacity-60'
				),
				style
			]}
			onPress={disabled ? undefined : onPress}
			disabled={disabled}
		>
			{loading ? (
				<ActivityIndicator color={tw.color(type === 'primary' ? 'white' : `${primary}-dark`)} size={'small'} style={tw`py-1`} />
			) : (
				<Text
					style={[
						tw.style(
							'text-lg centered font-medium',
							textColorStyle,
							disabled && 'text-gray-400'
						),
						textStyle
					]}
				>
					{typeof text === 'function'
						? text(textColorStyle, bgColorStyle)
						: text && <Text style={tw`flex-1`}>{text}</Text>}
					{children}
				</Text>
			)}
		</TouchableOpacity>
	);
};

export default Button;
