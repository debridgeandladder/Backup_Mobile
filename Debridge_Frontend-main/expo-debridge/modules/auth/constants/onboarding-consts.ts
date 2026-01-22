import { ImageSourcePropType } from "react-native";
import { UserRole } from "../types";

import {
	ONBOARDING_LOCATION_BLUE,
	ONBOARDING_MONEY_BLUE,
	ONBOARDING_PRICE_GREEN,
	ONBOARDING_SELECT_PERSON_GREEN,
	ONBOARDING_SELECT_SERVICE_BLUE,
	ONBOARDING_HANDSHAKE_GREEN,
	ONBOARDING_HANDSHAKE_BLUE,
} from "@/shared/consts/images";

export interface OnboardingSlide {
	id: number;
	heading: string;
	subText: string;
	image: ImageSourcePropType;
}

export const ROLE_BUTTON_DESC = {
	[UserRole.SERVICE_USER]: "Request services and find professionals.",
	[UserRole.SERVICE_PROVIDER]: "Earn by offering your skills to clients",
};

export const onboardingConsts: Partial<Record<UserRole, OnboardingSlide[]>> = {
	[UserRole.SERVICE_PROVIDER]: [
		{
			id: 0,
			heading: "Get jobs near you",
			subText: "We connect you to nearby service requests so you never miss local jobs.",
			image: ONBOARDING_LOCATION_BLUE,
		},
		{
			id: 1,
			heading: "Choose the jobs you want",
			subText: "View job details and accept only what works for you.",
			image: ONBOARDING_SELECT_SERVICE_BLUE,
		},
		{
			id: 2,
			heading: "Your work, our money",
			subText: "Clients pay you directly. We don’t take a cut.",
			image: ONBOARDING_MONEY_BLUE,
		},
	],

	[UserRole.SERVICE_USER]: [
		{
			id: 0,
			heading: "Find trusted providers",
			subText: "We connect you with reliable workers near you.",
			image: ONBOARDING_HANDSHAKE_GREEN,
		},
		{
			id: 1,
			heading: "Get the best rates",
			subText: "Compare provider ratings and prices to choose the best fit.",
			image: ONBOARDING_PRICE_GREEN,
		},
		{
			id: 2,
			heading: "Hassle Free Service",
			subText: "Pay privately while we track the job until it’s done.",
			image: ONBOARDING_SELECT_PERSON_GREEN,
		},
	],
};
;









