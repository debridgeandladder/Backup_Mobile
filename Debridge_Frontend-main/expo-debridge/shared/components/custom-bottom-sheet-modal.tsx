import { useDynamcicColors, useHeadingColor } from '@/hooks/useThemeStyles';
import { logMessage } from '@/libs';
import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { useEffect, useRef } from 'react';
import { StyleProp, Text, ViewStyle } from 'react-native';
import BgGradient from './bg-gradient';

interface CustomBottomSheetModalProps {
	visible: boolean;
	onClose?: () => void;
	heading?: string;
	children?: React.ReactNode;
	snapPoints?: (string | number)[];
	style?: StyleProp<ViewStyle>;
	containerStyle?: StyleProp<ViewStyle>;
	preventSwipeClose?: boolean;
	bgStyle?: StyleProp<ViewStyle>;
	index?: number;
}

const CustomBottomSheetModal = ({
	visible,
	onClose,
	heading,
	children,
	snapPoints = ['40%'],
	style = tw`container`,
	containerStyle,
	preventSwipeClose,
	bgStyle,
	index,
}: CustomBottomSheetModalProps) => {
	const sheetRef = useRef<BottomSheetModal>(null);

	const headingColor = useHeadingColor()
	const [bottomSheetChanged, setBottomSheetChanged] = React.useState<number | undefined>(undefined);
	useEffect(() => {

		if (visible) {
			sheetRef.current?.present();
		} else {
			sheetRef.current?.close();
		}

	}, [visible, !!sheetRef.current]);

	console.log("BOTTOM SHEET", visible, "ANY")

	// Get theme from zustand theme store
	const { theme2 } = useThemeStrs()

	// State for bottom sheet changed

	return (
		<BottomSheetModal
			onChange={(a) => setBottomSheetChanged(a)}
			ref={sheetRef}
			snapPoints={snapPoints}
			enableDynamicSizing={false}
			onDismiss={preventSwipeClose ? undefined : onClose}
			style={[style]}
			index={index}
			handleIndicatorStyle={tw`my-2 w-[20%] bg-sub-paragraph-${theme2}/50`}
			backgroundStyle={[tw`bg-dark-${theme2}`, bgStyle]}
			containerStyle={[containerStyle]}
			backdropComponent={(props) => (
				<BottomSheetBackdrop
					{...props}
					disappearsOnIndex={-1} // hide when sheet closes
					appearsOnIndex={0}     // show when sheet opens
					opacity={0.5}          // dim amount
					pressBehavior={preventSwipeClose ? 'none' : 'close'}
				/>
			)}
			enablePanDownToClose={!preventSwipeClose}
		//enableDismissOnClose
		>


			{heading && (
				<Text style={tw`text-xl text-center mb-4 font-semibold text-${headingColor}-${theme2}`}>{heading}</Text>
			)}
			{children}
		</BottomSheetModal>
	);
};

export default CustomBottomSheetModal; 
