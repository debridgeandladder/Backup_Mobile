import { Button } from '@/components';
import { logMessage } from '@/libs';
import tw from '@/libs/twrnc';
import { useCreateChatRoom } from '@/modules/chat/hooks/useChatQueries';
import { usePublicProviderQuery } from '@/modules/profile/hooks/usePublicProvider';
import { useLoadingOverlay, usePromptOverlayStore, useUserStore } from '@/store';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useAwardLeadMutation } from '../hooks';
import { navigateToChatRoom } from '@/modules/chat/utils/navigateToChatRoom';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface MessageSelectButtonsProps {
	leadId: string;
	providerId: string;
	selectText?: string;
	messageText?: string;
	style?: any;
	room_id?: string | null;
}

const MessageSelectButtons: React.FC<MessageSelectButtonsProps> = ({
	leadId,
	providerId,
	selectText = "Award",
	messageText = "Message",
	style,
	room_id,
}) => {

	const awardLeadMutation = useAwardLeadMutation();
	const createChatRoomMutation = useCreateChatRoom();
	//const existingRoomId = leadChatRoomsQuery.data?.room_id;

	const Loader = useLoadingOverlay();
	const Alert = usePromptOverlayStore();
	const { data: providerData } = usePublicProviderQuery(providerId);


	const handleSelect = () => {
		const providerName = providerData?.user?.full_name || 'this provider';
		Alert.show(
			<View>
				<Text>Are you sure you want to give this job to</Text>
				<Text style={tw`font-bold mt-1`}>{providerName}?</Text>
			</View>,
			'Award Job',
			[
				{ text: 'No', style: 'cancel' },
				{
					text: 'Yes',
					style: 'destructive',
					onPress: async () => {
						Loader.show('Please wait', '');
						try {
							const res = await awardLeadMutation.mutateAsync({
								leadId,
								providerId,
							});
							console.log("MessageSelectButtons", "handleSelect", { res });
						} catch (err) {
							logMessage("MessageSelectButtons", "handleSelect", { err: err.message });
							Alert.show("Select Service Provider", "Work In Progress", undefined, 'error');
						} finally {
							Loader.hide();
						}
					}
				}
			],
			'info'
		);
	};

	const chatLoading = createChatRoomMutation.isPending //||leadChatRoomsQuery.isLoading;
	const profile = useUserStore(s => s.profile);

	const handleMessage = async () => {
		logMessage("MessageSelectButtons", "handleMessage", { user_id: profile?.id, room_id: room_id });
		if (chatLoading) return;
		let chat_room_id = room_id;

		try {
			const res = await createChatRoomMutation.mutateAsync({
				lead_id: leadId,
				provider_id: providerId,
			});

			Loader.hide();
			chat_room_id = res.room_id;
		} catch (error) {
			let err = error as any;
			console.log("MessageSelectButtons", "handleMessage", { err: err.message });
			Alert.show("Error", err.message, undefined, 'error');
		} finally {
			Loader.hide()
		}

		if (chat_room_id) {
			navigateToChatRoom({
				leadId,
				userId: profile?.id!,
				providerId,
				roomId: chat_room_id,
			});
			return;
		}
	};

	return (
		<Animated.View entering={FadeInDown.delay(1250)} style={[tw`flex-row w-full container gap-2 pb-[28px] mt-auto`, style]}>
			<Button
				disabled={!providerId || chatLoading}
				text={(textStyle) => (
					<View style={tw`flex-row centered gap-0.5`}>
						<Text style={tw.style('mr-3 text-lg', textStyle, 'font-semibold')}>
							{selectText}
						</Text>
						{chatLoading ?
							<ActivityIndicator size="small" color={tw.color('white')} />
							:
							<Ionicons name="checkmark-circle-sharp" size={20} color={tw.color('white')} />
						}
					</View>
				)}

				style={tw`flex-1 px-0.5`}
				type="primary"
				pill
				small
				onPress={handleSelect}
			/>
			<Button
				disabled={!providerId || chatLoading}
				text={(textStyle) => (
					
					<View style={tw`flex-row centered gap-0.5`}>
						<Text style={tw.style('mr-3 text-lg', textStyle, 'font-semibold')}>
							{messageText}
						</Text>
						{chatLoading ?
							<ActivityIndicator size="small" color={tw.color('white')} />
							:
							<Ionicons name="chatbubble" size={20} color={tw.color('white')} />
						}
					</View>
				)}
				style={tw`flex-1 px-0.5 !py-1`}
				type="primary"
				pill
				onPress={handleMessage}
			/>
		</Animated.View>
	);
};

export default MessageSelectButtons;
