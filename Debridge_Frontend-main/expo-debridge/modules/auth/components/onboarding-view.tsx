import { Button } from "@/components";
import { onboardingConsts } from "../constants/onboarding-consts";
import { InfoView } from "./info-view";
import tw from "@/shared/libs/twrnc";
import { useRef, useState } from "react";
import {
	Text,
	View } from "react-native";
import PagerView from "react-native-pager-view";
import { UserRole } from "../types";
import { useDynamcicColors, useHeadingColor, usePrimaryColor } from "@/shared/hooks";
import { useThemeStr } from "shared/store";
import BgGradient from "shared/components/bg-gradient";

interface OnboardingViewProps {
	onComplete: () => void;
	role: UserRole;
}

export const OnboardingView = ({ onComplete, role }: OnboardingViewProps) => {
	const pagerRef = useRef<PagerView>(null);
	const [currentPage, setCurrentPage] = useState(0);
	const primary = usePrimaryColor(role);

	const handlePageSelected = (event: any) => {
		setCurrentPage(event.nativeEvent.position);
	};

	const slides = onboardingConsts[role] || [];

	const handleNext = () => {
		if (currentPage < slides.length - 1) {
			pagerRef.current?.setPage(currentPage + 1);
		} else {
			onComplete();
		}
	};

	const headingColor = useHeadingColor(role)
	const theme = useThemeStr()
	const roleText = role === UserRole.SERVICE_USER ? "User" : "Provider"
	const isOnLastSlide = currentPage === slides.length - 1
	return (
		<View style={tw`flex-1 rounded-t-3xl overflow-hidden`}>
			<BgGradient role={role} style={tw`opacity-50`} />
			<View style={tw`w-full pt-6`}>
				<Text style={tw`text-2xl text-center w-full font-bold-2 text-${headingColor}-${theme}`}>
					Continue as a {roleText}
				</Text>
			</View>
			<PagerView
				ref={pagerRef}
				style={tw`flex-1`}
				initialPage={0}
				onPageSelected={handlePageSelected}
			>
				{slides.map((slide) => (
					<View key={slide.id}>
						<InfoView
							heading={slide.heading}
							subText={slide.subText}
							image={slide.image}
							role={role}
						/>
					</View>
				))}
			</PagerView>
			<View style={tw`px-6 pb-12`}>
				<View style={tw`mb-6`}>
					<View style={tw`flex-row justify-center gap-2`}>
						{slides.map((_, index) => (
							<View
								key={index}
								style={[
									tw.style(
										`w-2 h-2 rounded-full`,
										currentPage === index ? `bg-${primary}` : `bg-gray-300`
									)]}
							/>
						))}
					</View>
				</View>
				<View style={tw`flex-col gap-3`}>
					<NextButton isOnLastSlide={isOnLastSlide} onPress={handleNext} role={role} />
					{!isOnLastSlide && (
						<Button forcedRole={role} type="ghost" text="Skip" onPress={onComplete} />
					)}
				</View>
			</View>
		</View>
	);
};
const NextButton = ({ onPress, isOnLastSlide, role }: { role: UserRole, onPress: () => void, isOnLastSlide: boolean }) => {

	const [loading, setLoading] = useState(false)
	const handleNext = () => {
		if (isOnLastSlide) {
			setLoading(true)
		}

		onPress()
	}
	return (
		<Button forcedRole={role}
			loading={loading} type="primary" pill text={
				isOnLastSlide ? "Continue" : "Next"
			} onPress={handleNext} />
	)
}



















