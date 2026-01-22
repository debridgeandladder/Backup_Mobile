import { usePrimaryColor } from "@/hooks/useThemeStyles";
import tw from "@/libs/twrnc";
import { UserRole } from "@/modules/auth/types";
import { useThemeStr } from "@/store/theme-store";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { useWindowDimensions } from "react-native";
import { Style } from "twrnc";

const BgGradient = ({
	from,
	to,
	inverted,
	role,
	style,
}: Partial<{
	from: string;
	to: string;
	inverted?: boolean;
	role?: UserRole;
	style?: Style;
}>) => {
	const { width, height } = useWindowDimensions();
	const theme = useThemeStr();

	const primary = usePrimaryColor(role);

	const gradientColors = {
		light: [tw.color(`light-${primary}`)!, tw.color("page-light")!],
		dark: [tw.color(primary + "-dark")!, tw.color(primary)!],
	};

	const selectedGradient =
		from && to ? [from, to] : gradientColors[theme] || ["black", "white"];

	return (
		<LinearGradient
			//@ts-ignore
			colors={selectedGradient}
			start={{ x: 0.5, y: 0.3 * (inverted ? -1 : 1) }}
			end={{ x: 0.5, y: 0.58 }}
			style={tw.style(`absolute top-0 left-0`, {
				width: width,
				height: height * 1.3,
			},
				style)}
		/>
	);
};

export default BgGradient;
