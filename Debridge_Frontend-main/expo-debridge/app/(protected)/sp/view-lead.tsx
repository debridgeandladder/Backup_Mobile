import { useAllServiceTags } from "@/modules/profile/hooks/useServiceTags";
import { usePublicServiceUser } from "@/modules/auth/hooks";
import { useGetLeadByPurchases } from "@/modules/service-requests/hooks";
import { useLead } from "@/modules/service-requests/hooks/provider-lead-hooks";
import { useChatByLead, useCreateChatRoom } from "@/modules/chat/hooks/useChatQueries";
import {
	useLoadingOverlayStore,
	usePromptOverlayStore,
	useThemeStr,
	useUserStore,
} from "@/store";
import BoughtLeadScreen from "@/modules/service-requests/components/bought-lead";
import SPViewLead from "@/modules/service-requests/components/sp-view-lead";
import React, { useMemo } from "react";
import {
	ActivityIndicator,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import tw from "@/libs/twrnc";

const UNLOCK_PRICE = 500;

interface PublicServiceUserData {
	id: string;
	full_name?: string;
	email?: string;
	phone_number?: string;
	profile_image_url?: string | null;
}

export default function SPViewLeadPage() {
	const { leadId } = useLocalSearchParams<{ leadId?: string }>();
	const router = useRouter();
	const showPrompt = usePromptOverlayStore((s) => s.show);
	const { profile } = useUserStore();
	const theme = useThemeStr();

	const { data: serviceTags } = useAllServiceTags(true);
	const { data: participantsData, isLoading: isLoadingPurchased } =
		useGetLeadByPurchases(leadId!);
	const { data: chatRoomData } = useChatByLead(leadId!, profile?.id!);
	const createRoomMutation = useCreateChatRoom();

	const { data: lead, isLoading } = useLead(leadId, true);
	const serviceUserId = lead?.service_user_id;
	const { data: serviceUserData } = usePublicServiceUser(serviceUserId || undefined);

	const serviceTagName = useMemo(() =>
		serviceTags?.find((t) => t.id === lead?.service_tag_id)?.name,
		[serviceTags, lead?.service_tag_id]
	);

	const customerName = useMemo(() =>
		(serviceUserData as PublicServiceUserData | undefined)?.full_name ||
		(serviceUserData as PublicServiceUserData | undefined)?.email ||
		"",
		[serviceUserData]
	);

	const customerProfileUrl = useMemo(() =>
		(serviceUserData as PublicServiceUserData | undefined)?.profile_image_url,
		[serviceUserData]
	);

	const locationDisplay = lead?.location?.town || "";

	const participantsCount = participantsData?.purchasers.length || 0;
	const roomId = chatRoomData?.room_id;

	const contactDisplay = useMemo(() => {
		const phone = (serviceUserData as PublicServiceUserData | undefined)?.phone_number || " ";
		return phone;
	}, [serviceUserData]);

	if (!leadId) {
		return (
			<SafeAreaView edges={{ bottom: "maximum", top: "maximum" }} style={tw`flex-1`}>
				<View style={tw`flex-1 items-center justify-center`}>
					<Text>Invalid lead ID</Text>
				</View>
			</SafeAreaView>
		);
	}

	if ((isLoading || isLoadingPurchased) && !lead) {
		return (
			<SafeAreaView edges={{ bottom: "maximum", top: "maximum" }} style={tw`flex-1`}>
				<View style={tw`flex-1 items-center justify-center bg-page-${theme}`}>
					<ActivityIndicator size="large" color={tw.color(`primary-${theme}`)} />
				</View>
			</SafeAreaView>
		);
	}

	if (!lead && !isLoading) {
		return (
			<SafeAreaView edges={{ bottom: "maximum", top: "maximum" }} style={tw`flex-1`}>
				<View style={tw`flex-1 items-center justify-center bg-page-${theme} px-8`}>
					<MaterialIcons
						name="error-outline"
						size={64}
						color={tw.color(`paragraph-${theme}/50`)}
					/>
					<Text style={tw`text-lg font-semibold text-primary-${theme} mt-4 mb-2 text-center`}>
						Failed to Load Lead
					</Text>
					<Text style={tw`text-base text-paragraph-${theme} text-center mb-6`}>
						Unable to load this lead. Please check your connection and try again.
					</Text>
					<TouchableOpacity
						style={tw`bg-primary-${theme} px-6 py-3 rounded-full`}
						onPress={() => router.back()}
					>
						<Text style={tw`text-white font-semibold`}>Go Back</Text>
					</TouchableOpacity>
				</View>
			</SafeAreaView>
		);
	}

	if (!lead) {
		return null;
	}

	const leadData = {
		id: lead.id,
		service_tag_id: lead.service_tag_id,
		lead_type: lead.lead_type,
		description: lead.description,
		title: lead.title,
		price: lead.price?.toString() || '',
		location: lead.location,
	};

	return (
		<SPViewLead
			leadId={leadId!}
			leadData={leadData}
			serviceTagName={serviceTagName}
			customerName={customerName}
			customerProfileUrl={customerProfileUrl}
			locationDisplay={locationDisplay}
			contactDisplay={contactDisplay}
			participantsCount={participantsCount}
			roomId={roomId}
			isCreateRoomPending={createRoomMutation.isPending}
			unlockPrice={UNLOCK_PRICE}
		/>
	);
}
