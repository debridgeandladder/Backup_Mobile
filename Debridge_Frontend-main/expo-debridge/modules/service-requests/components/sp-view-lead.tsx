import { Avatar, MediaGallery } from "@/components";
import { useDynamcicColors } from "@/shared/hooks";
import tw from "@/libs/twrnc";
import { useLoadingOverlayStore, usePromptOverlayStore, useThemeStr } from "@/store";
import { useWebViewBottomSheetStore } from "@/store/webview-bottom-sheet-store";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import React, { useCallback, useMemo } from "react";
import {
	ActivityIndicator,
	Linking,
	ScrollView,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import PriceRangePrompt from "./price-range-prompt";
import { handlePaystackNavigation, PaystackCallbackParams } from "../libs/paystack-helper";
import {
	useCancelReservationMutation,
	usePurchaseLeadMutation,
	useReserveLeadMutation,
} from "../hooks/provider-lead-hooks";
import { useVerifyPaymentMutation } from "../hooks/payment-hooks";
import { useUserStore } from "@/store";

export interface SPViewLeadProps {
	leadId: string;
	leadData: {
		id: string;
		service_tag_id?: string | null;
		lead_type?: string;
		description?: string | string[] | null;
		title?: string;
		price?: string | number | null;
		location?: {
			town?: string | null;
		} | null;
	};
	serviceTagName: string | undefined;
	customerName: string;
	customerProfileUrl?: string | null;
	locationDisplay: string;
	contactDisplay: string;
	participantsCount: number;
	roomId?: string | null;
	isCreateRoomPending: boolean;
	unlockPrice: number;
}

export default function SPViewLead({
	leadId,
	leadData,
	serviceTagName,
	customerName,
	customerProfileUrl,
	locationDisplay,
	contactDisplay,
	participantsCount,
	roomId,
	isCreateRoomPending,
	unlockPrice,
}: SPViewLeadProps) {
	const { heading, primary } = useDynamcicColors();
	const theme = useThemeStr();
	const { show: showLoading, hide: hideLoading } = useLoadingOverlayStore();
	const showPrompt = usePromptOverlayStore((s) => s.show);
	const hidePrompt = usePromptOverlayStore((s) => s.hide);
	const { show: showWebView, hide: hideWebView } = useWebViewBottomSheetStore();
	const { profile } = useUserStore();

	const cancelReservationMutation = useCancelReservationMutation();
	const reserveMutation = useReserveLeadMutation();
	const purchaseMutation = usePurchaseLeadMutation();
	const verifyPayment = useVerifyPaymentMutation();

	const [justBoughtLead, setJustBoughtLead] = React.useState(false);

	const descriptionArray: string[] = useMemo(() => {
		const desc = leadData?.description;
		if (!desc) return ["No description provided."];
		return Array.isArray(desc) ? desc : [desc];
	}, [leadData?.description]);

	const jobDescription = descriptionArray[0] || "No description provided.";
	const mediaImages = descriptionArray
		.slice(1)
		.filter((img: string) => img && img.trim() !== "");

	const isBought = !!roomId;

	const handlePaymentComplete = useCallback(async (checkout: PaystackCallbackParams) => {
		showLoading("Processing Payment", "Verifying your transaction");
		try {
			if (checkout.status === "success") {
				const verifyResponse = await verifyPayment.mutateAsync({
					reference: checkout.reference,
					leadId: leadData.id,
				});
				setJustBoughtLead(true);
				hideLoading();
				return;
			}
			if (checkout.status === "failed") {
				showPrompt(
					"Payment Failed",
					"Your payment could not be completed. Please try again.",
					[{ text: "OK", style: "destructive" }]
				);
				hideLoading();
				return;
			}
			showPrompt(
				"Payment Pending",
				"Payment was cancelled. Please try again.",
				[{ text: "OK", style: "default" }]
			);
		} catch {
			showPrompt(
				"Purchase Failed",
				"Unable Verify Purchase at the moment. Please pay again.",
				[{ text: "OK", style: "default" }],
				"error"
			);
		} finally {
			hideLoading();
		}
	}, [leadData.id, showLoading, hideLoading, showPrompt, verifyPayment]);

	const onPaymentRequired = useCallback((authUrl: string) => {
		showWebView({
			url: authUrl,
			onNavigationStateChange: async (navState) => {
				await handlePaystackNavigation(
					navState,
					handlePaymentComplete,
					() => {
						showPrompt(
							"Payment Failed",
							"Payment was cancelled. Please try again.",
							[{ text: "OK", style: "default" }]
						);
					}
				);
			},
			onClose: () => hideWebView(),
		});
	}, [showWebView, hideWebView, handlePaymentComplete, showPrompt]);

	const handleUnlockLead = useCallback(async (skipReserve = false, priceData?: { lowest_price: number; highest_price: number }) => {
		if (!leadData || !profile?.id) return;
		showLoading("Reserving lead...", "Processing");
		try {
			try {
				if (!skipReserve) {
					await cancelReservationMutation.mutateAsync({
						lead_id: leadData.id,
					});
				}
			} catch (cancelError) {
				console.log("CANCEL RESERVATION", "Failed to cancel existing reservation", cancelError);
			}

			if (!skipReserve) {
				await reserveMutation.mutateAsync({
					lead_id: leadData.id,
					service_provider_id: profile.id,
					provider_price_quote: priceData?.lowest_price || 0,
				});
			}

			showLoading("Processing payment...", "Purchase Lead");

			const result: any = await purchaseMutation.mutateAsync({
				lead_id: leadData.id,
				service_provider_id: profile.id,
			});

			const payment = result.data?.payment;
			const authUrl =
				payment?.data?.data?.authorization_url ||
				payment?.data?.authorization_url;

			if (authUrl) {
				onPaymentRequired(authUrl);
			}
		} catch {
			showPrompt(
				"Purchase Failed",
				"Unable to complete purchase at the moment. Please try again.",
				[{ text: "OK", style: "default" }],
				"error"
			);
		} finally {
			hideLoading();
		}
	}, [leadData, profile?.id, cancelReservationMutation, showLoading, reserveMutation, purchaseMutation, onPaymentRequired, showPrompt, hideLoading]);

	const handleContact = useCallback(() => {
		if (isBought) {
			Linking.openURL(`tel:${contactDisplay}`);
		}
	}, [isBought, contactDisplay]);

	const ShowPriceQuotePrompt = useCallback(() => {
		showPrompt(
			'Price Range',
			<PriceRangePrompt
				onSubmit={async (data) => {
					hidePrompt();
					await handleUnlockLead(false, { lowest_price: data.lowest_price, highest_price: data.highest_price });
				}}
			/>,
			[]
		);
	}, [showPrompt, hidePrompt, handleUnlockLead]);

	const handleProceedFromBoughtLeadScreen = useCallback(() => {
		setJustBoughtLead(false);
	}, []);

	if (!leadId) return null;

	return (
		<>
			<SafeAreaView edges={{ bottom: "maximum", top: "off" }} style={tw`flex-1`}>
				<View style={tw`bg-page-${theme} flex-1`}>
					<ScrollView style={tw`flex-1`} contentContainerStyle={tw`pb-32`}>
						<View style={tw` mx-4 mt-4 rounded-lg container`}>
							<View style={tw`flex-row items-center`}>
								<Avatar
									firstname={customerName}
									photoUrl={customerProfileUrl!}
									size="2xl"
									style={tw`mr-4`}
								/>
								<View style={tw`flex-1`}>
									<Text numberOfLines={1} style={tw`text-xl font-semibold text-${primary}-${theme}`}>
										{customerName}
									</Text>
									<View style={tw`w-[70%] bg-paragraph-${theme}/20 h-px my-0.5`} />
									<View style={tw`flex-row mt-1`}>
										<MaterialIcons
											name="location-pin"
											size={16}
											color={tw.color(`${primary}-${theme}/50`)}
											style={tw`mt-[2px]`}
										/>
										<Text style={tw`text-sm text-${primary}-${theme} ml-0.5`}>
											{locationDisplay}
										</Text>
									</View>
								</View>
							</View>
						</View>

						<View style={tw`bg-card-${theme}/5 mx-4 mt-4 gap-2 rounded-lg py-4 container`}>
							<View style={tw`flex-row centered gap-2`}>
								<Text style={tw`text-sm font-semibold text-${primary}-${theme}`}>
									Service Needed
								</Text>
								<Text style={tw`text-sm text-right font-semibold flex-1 text-sub-paragraph-${theme}`}>
									{serviceTagName}
								</Text>
							</View>
							<View style={tw`flex-row centered gap-2`}>
								<Text style={tw`text-sm font-medium text-${primary}-${theme}`}>
									Job Type
								</Text>
								<Text style={tw`text-sm text-right font-medium flex-1 text-sub-paragraph-${theme}`}>
									{leadData?.lead_type === 'urgent' && (
										<Ionicons name='alert-circle' color={tw.color(`sub-paragraph-${theme}`)} size={16} />
									)}
									{leadData?.lead_type === 'urgent' ? 'Urgent' : 'Normal'}
								</Text>
							</View>
						</View>

						<View style={tw`bg-card-${theme}/5 mx-4 mt-4 rounded-lg py-4 container`}>
							<View style={tw`mb-4`}>
								<Text style={tw`text-sm font-medium text-${primary}-${theme} mb-2`}>
									Job Description
								</Text>
								<Text style={tw`text-xs my-2 font-normal text-paragraph-${theme}`}>
									{jobDescription}
								</Text>
							</View>
							<Text style={tw`text-sm font-medium text-${primary}-${theme} my-2`}>
								Media Upload
							</Text>
							<MediaGallery images={mediaImages} theme={theme} />
						</View>

						<View style={tw`bg-card-${theme}/5 mx-4 mt-4 rounded-lg py-4 container `}>
							<TouchableOpacity
								onPress={handleContact}
								style={tw`mb-4 flex-row items-center justify-between`}
							>
								<Text style={tw`text-sm font-medium text-${primary}-${theme}`}>
									Contact
								</Text>
								<View style={tw`flex-row items-center justify-between p-2 bg-page-light rounded-full`}>
									<Text style={tw`text-xs font-normal text-sub-paragraph-${theme}`}>
										{contactDisplay}
									</Text>
									<View style={tw`flex-row items-center ml-1`}>
										{!isBought && (
											<MaterialIcons
												name="lock"
												size={16}
												color={tw.color(`${primary}-${theme}/50`)}
												style={tw`mr-2`}
											/>
										)}
										{isBought && (
											<MaterialIcons
												name="phone"
												size={20}
												color={tw.color(`${primary}-${theme}`)}
											/>
										)}
									</View>
								</View>
							</TouchableOpacity>

							<View style={tw`flex-row justify-between items-center mb-2 centered`}>
								<Text style={tw`text-xs text-center text-sub-paragraph-${theme}/70`}>
									{participantsCount ? participantsCount : "No"} other service provider{Number(participantsCount) > 1 ? 's have' : ' has'} shown interest in this lead
								</Text>
							</View>
						</View>
					</ScrollView>

					<Animated.View
						entering={FadeInDown.duration(800)}
						style={tw`absolute bottom-12 left-0 right-0 items-center`}
					>
						<TouchableOpacity
							style={tw`bg-${primary} rounded-full py-4 w-4/5`}
							onPress={ShowPriceQuotePrompt}
						>
							<View style={tw`gap-4 items-center flex-row centered`}>
								<View style={tw`flex-row items-center`}>
									<Text style={tw`text-white font-semibold text-lg`}>
										Pay {unlockPrice} NGN to Unlock Lead
									</Text>
								</View>
								{isCreateRoomPending && (
									<ActivityIndicator size="small" color="white" />
								)}
							</View>
						</TouchableOpacity>
					</Animated.View>
				</View>
			</SafeAreaView>
		</>
	);
}
