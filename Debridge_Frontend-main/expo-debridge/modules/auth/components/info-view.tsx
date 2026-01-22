import tw from "@/libs/twrnc";
import { useThemeStr } from "@/store";
import { Image, ImageSourcePropType, Text, View } from "react-native";
import { useHeadingColor, usePrimaryColor } from "@/hooks/useThemeStyles";
import { UserRole } from "../types";

interface InfoViewProps {
	heading: string;
	subText: string;
	image: ImageSourcePropType;
	role: UserRole
}

export const InfoView = ({ heading, subText, image, role }: InfoViewProps) => {
	const theme = useThemeStr()
	const headingColor = useHeadingColor(role)
	const primary = usePrimaryColor(role)
	return (
		<View style={tw`flex-1 items-center p-6`}>

			<View style={tw`flex-1 justify-center items-center`}>
				<View style={tw`justify-center items-center w-full overflow-hidden rounded-full bg-${primary} w-64 h-64`}>
					<Image source={image} style={tw`w-full h-full opacity-60 `} resizeMode="cover" />
				</View>
			</View>

			<Text style={tw.style(`text-xl font-bold-2 text-${headingColor}-${theme}`)}>
				{heading}
			</Text>

			<Text style={tw`leading-[1.5] text-base font-normal text-sub-paragraph-${theme} text-center mt-2`}>
				{subText}
			</Text>

			<View style={tw`h-12`} />
		</View>
	);
};
