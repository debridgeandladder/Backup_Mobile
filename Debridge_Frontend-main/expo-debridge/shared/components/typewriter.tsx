import tw from "@/libs/twrnc";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import Animated, {
	useAnimatedStyle,
	useSharedValue,
	withSequence,
	withTiming,
	ZoomIn
} from "react-native-reanimated";
import { Style } from "twrnc";

export type TypeWriterTextObj = {
	display: string; // required: the text to display
	style?: string; // tailwind style string, overrides global style
	fontSize?: number; // overrides global fontSize
	cycleDelay?: number; // overrides global cycleDelay
	speed?: number; // overrides global speed
};

export type TypeWriterText = string | TypeWriterTextObj;

type TypeWriterProps = {
	texts: TypeWriterText[] | TypeWriterText; // Accept array of strings/objects or single string/object
	speed?: number; // default typing speed in ms
	loop?: boolean;
	cycleDelay?: number; // default delay between cycling through texts in ms
	style?: Style,
	fontSize?: number; // default font size in px, affects circ and logo size
	showCursor?: boolean;
};

const getTextObj = (
	item: TypeWriterText,
	defaults: { fontSize: number; cycleDelay: number; speed: number }
): Required<TypeWriterTextObj> => {
	if (typeof item === "string") {
		return {
			display: item,
			style: '',
			fontSize: defaults.fontSize,
			cycleDelay: defaults.cycleDelay,
			speed: defaults.speed,
		};
	}
	return {
		display: item.display,
		style: item.style ?? '',
		fontSize: item.fontSize ?? defaults.fontSize,
		cycleDelay: item.cycleDelay ?? defaults.cycleDelay,
		speed: item.speed ?? defaults.speed,
	};
};

const TypeWriter: React.FC<TypeWriterProps> = ({
	texts,
	speed = 100,
	loop = false,
	cycleDelay = 2000,
	style = tw`text-lg text-white`,
	fontSize = 20,
	showCursor = false,
}) => {
	const [sliceValue, setSliceValue] = useState(0);
	const [currentTextIndex, setCurrentTextIndex] = useState(0);
	const [isClearing, setIsClearing] = useState(false);

	// Animated values
	const animatedFontSize = useSharedValue(fontSize);
	const animatedCircSize = useSharedValue(fontSize * 1.5);
	const animatedLogoSize = useSharedValue(fontSize * 1.2);
	const animatedMarginLeft = useSharedValue(fontSize * 0.25);
	const textOpacity = useSharedValue(1);
	const logoScale = useSharedValue(1);

	// Always work with an array
	const textArray = Array.isArray(texts) ? texts : [texts];

	// Get current text object based on index, resolving all props
	const currentTextObj = getTextObj(textArray[currentTextIndex], {
		fontSize,
		cycleDelay,
		speed,
	});

	// Animate size changes when fontSize changes
	useEffect(() => {
		const newFontSize = currentTextObj.fontSize;
		const newCircSize = newFontSize * 1.5;
		const newLogoSize = newFontSize * 1.2;
		const newMarginLeft = newFontSize * 0.25;

		// Animate all size changes together
		animatedFontSize.value = withTiming(newFontSize, { duration: 750 });
		animatedCircSize.value = withTiming(newCircSize, { duration: 750 });
		animatedLogoSize.value = withTiming(newLogoSize, { duration: 750 });
		animatedMarginLeft.value = withTiming(newMarginLeft, { duration: 750 });

		// Add a subtle scale animation to the logo
		logoScale.value = withSequence(
			withTiming(1.1, { duration: 300 }),
			withTiming(1, { duration: 300 })
		);
	}, [currentTextObj.fontSize]);

	// Animate text transitions
	useEffect(() => {
		if (sliceValue === 0 && currentTextIndex > 0) {
			// New text starting - fade in effect
			textOpacity.value = withSequence(
				withTiming(0, { duration: 100 }),
				withTiming(1, { duration: 200 })
			);
		}
	}, [currentTextIndex]);

	// Effect 1: Typing effect (handles typing out the text)
	useEffect(() => {
		if (isClearing) return; // Only type when not clearing

		if (sliceValue < currentTextObj.display.length) {
			const typingTimeout = setTimeout(() => {
				setSliceValue((prev) => prev + 1);
			}, currentTextObj.speed);

			return () => clearTimeout(typingTimeout);
		}

		// When finished typing, do nothing here. Clearing is handled in another effect.
	}, [sliceValue, currentTextObj, isClearing]);

	// Effect 2: When finished typing, wait cycleDelay, then start clearing
	useEffect(() => {
		if (isClearing) return; // Only trigger when not clearing
		if (
			sliceValue === currentTextObj.display.length &&
			currentTextObj.display.length > 0
		) {
			const delayTimeout = setTimeout(() => {
				setIsClearing(true);
			}, currentTextObj.cycleDelay);

			return () => clearTimeout(delayTimeout);
		}
	}, [sliceValue, currentTextObj, isClearing]);

	// Effect 3: Clearing effect (handles deleting the text)
	useEffect(() => {
		if (!isClearing) return; // Only clear when isClearing

		if (sliceValue > 0) {
			const clearingTimeout = setTimeout(() => {
				setSliceValue((prev) => prev - 1);
			}, currentTextObj.speed / 3.5);

			return () => clearTimeout(clearingTimeout);
		}
		// When finished clearing, handle looping or stop
		if (sliceValue === 0) {
			if (currentTextIndex !== (textArray.length - 1)) {
				// Move to next text
				setIsClearing(false);
				setCurrentTextIndex((prev) => (prev + 1));
			} else if (loop) {
				setIsClearing(false);
				setCurrentTextIndex((prev) => (prev + 1) % textArray.length);
			}
		}
	}, [isClearing, sliceValue, loop, textArray.length, currentTextObj.speed]);

	// Reset sliceValue and clearing state when currentTextIndex changes
	useEffect(() => {
		setSliceValue(0);
		setIsClearing(false);
	}, [currentTextIndex]);

	// Animated styles
	const textAnimatedStyle = useAnimatedStyle(() => ({
		fontSize: animatedFontSize.value,
		opacity: textOpacity.value,
	}));

	const circleAnimatedStyle = useAnimatedStyle(() => ({
		width: animatedCircSize.value,
		height: animatedCircSize.value,
		marginLeft: animatedMarginLeft.value,
	}));

	const logoAnimatedStyle = useAnimatedStyle(() => ({
		width: animatedLogoSize.value,
		height: animatedLogoSize.value,
		marginLeft: animatedLogoSize.value / 4,
		marginTop: animatedLogoSize.value / 12,
		transform: [{ scale: logoScale.value }],
	}));

	return (
		<View style={tw`flex-row centered`}>
			<Animated.Text style={[style, tw`${currentTextObj.style}`, textAnimatedStyle]}>
				{currentTextObj.display.slice(0, sliceValue)}
			</Animated.Text>
			{showCursor && <Animated.View
				style={[
					tw`bg-white rounded-full centered`,
					circleAnimatedStyle,
				]}
			>
         
				{/* <Animated.Image
      entering={ZoomIn.delay(500)}
          source={IMAGES.bridgexLogoSmall}
          resizeMode="contain"
          style={[
            logoAnimatedStyle,
          ]}
        /> */}
			</Animated.View>}
		</View>
	);
};

export default TypeWriter;
