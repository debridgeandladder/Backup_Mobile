import tw from "@/libs/twrnc";
import { UserRole } from "@/modules/auth/types";
import { FontAwesome } from "@expo/vector-icons";
import { View } from "react-native";
import { usePrimaryColor, useHeadingColor } from "@/hooks/useThemeStyles";
import { Style } from "twrnc";
import Animated, { ZoomIn } from "react-native-reanimated";

export const BridgexDot = ({ style, role, dark, icon, size = 32, iconStyle }: { role: UserRole, dark?: boolean, icon?: boolean, size?: number, style?: Style, iconStyle?: Style }) => {
	const primary = usePrimaryColor(role);
	const heading = useHeadingColor(role);
	const color = dark ? `${heading}-light` : primary
	return (
		<Animated.View entering={ZoomIn.delay(500)} 
			style={tw.style(
				`w-[${size}px] h-[${size}px]`,
				'rounded-full shadow-xl centered',
				role === UserRole.SERVICE_PROVIDER ? `bg-${color} border-[3px] border-white` : `bg-page-light border-[4px] border-${color}`,
				style
			)} >
			{icon && <FontAwesome
				size={12 * size / 32}
				name={role === UserRole.SERVICE_PROVIDER ? 'wrench' : 'user'}
				color={tw.color(role === UserRole.SERVICE_PROVIDER ? 'white' : color)}
				style={iconStyle}
			/>}
		</Animated.View>)
}
