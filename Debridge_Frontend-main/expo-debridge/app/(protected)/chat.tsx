import { BigIconText, Button, LoadingPage } from "@/components";
import BgGradient from "@/components/bg-gradient";
import { PAGES } from "@/consts/pages";
import { useDynamcicColors } from "@/hooks/useThemeStyles";
import tw from "@/libs/twrnc";
import { useUserRole } from "@/modules/auth/hooks";
import { ProfileService } from "@/modules/auth/services";
import { User, UserRole } from "@/modules/auth/types";
import { ChatHeader, ChatInput, MessageList } from "@/modules/chat/components";
import { useChat } from "@/modules/chat/hooks";
import { ChatRoomPageLocalParams } from "@/modules/chat/types";
import { usePublicProviderQuery } from "@/modules/profile/hooks/usePublicProvider";
import { useProviderServiceTags } from "@/modules/profile/hooks/useServiceTags";
import { ProfileApiService } from "@/modules/profile/services/profile-api";
import { useGetLeadById, useLead } from "@/modules/service-requests/hooks";
import { usePromptOverlayStore } from "@/store";
import { useQuery } from "@tanstack/react-query";
import * as Linking from "expo-linking";
import { Redirect, useLocalSearchParams, usePathname, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { KeyboardAvoidingView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RatingsCard } from "@/modules/ratings/components";
import { useSTSByChatRoom } from "@/modules/chat/hooks/sts-hooks";
import { useDropActiveLead } from "@/store/active-lead-store";

export default function ChatScreen() {
  const { primary } = useDynamcicColors()
  const Alert = usePromptOverlayStore((state) => state.show);

  //make the active lead bottom sheet dissapear on chat screen
  useDropActiveLead();

  const router = useRouter();
  const params = useLocalSearchParams<ChatRoomPageLocalParams>();

  const { room_id, sp, su, lead_id } = params;

  const { messages, sendMessage, loadMoreMessages } = useChat({
    provider_id: sp,
    su,
    leadId: lead_id,
    room_id
  });


  const currentUserRole = useUserRole()
  const isCurrentServiceProvider =
    currentUserRole === UserRole.SERVICE_PROVIDER;

  const participant_id = isCurrentServiceProvider ? su : sp; // as SP you can only chat with SUs and vice versa

  const participantsDataQuery = useQuery({
    queryKey: ["ParticipantsData", su, sp, isCurrentServiceProvider],
    queryFn: async () => {
      console.log("Fetching user data...", {
        participant_id,
        currentUserRole,
        isCurrentServiceProvider,
      });
      let user: User;
      //if (!isCurrentServiceProvider) {
      user = (await ProfileApiService.getPublicProvider(participant_id as string))?.user;
      //} else {
      //user = (await ProfileService.getServiceUserPublic(participant_id as string));
      //}
      console.log("Fetched user data:", user);

      return user;
    },
    enabled: !!participant_id
  });

  const providerStagQuery = useProviderServiceTags(participant_id);

  const { data: lead } = useLead(lead_id as string);
  const leadAddressString = lead?.location?.town;

  const participantservice =
    participantsDataQuery.data?.role === UserRole.SERVICE_PROVIDER ?
      providerStagQuery.data?.at(0)?.name || 'Service Provider'
      : leadAddressString || 'Client'

  console.log("ChatScreen", {
    participantsDataQuery,
  })

  const isAwarded = lead?.awarded_provider_id === participantsDataQuery.data?.id;
  const [showRatingCard, setShowRatingCard] = useState(false);
  const { data: stsData } = useSTSByChatRoom(room_id);

  // Check for expired lead
  useEffect(() => {
    if (lead?.status === 'expired') {
      Alert.show(
        'Job Complete?',
        'Is this job complete?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Yes',
            style: 'destructive',
            onPress: () => setShowRatingCard(true)
          }
        ],
        'info'
      );
    }
  }, [lead?.status]);

  // Check for STS completion if user is service user
  useEffect(() => {
    if (stsData?.current_state === 'completed' && currentUserRole === UserRole.SERVICE_USER) {
      setShowRatingCard(true);
    }
  }, [stsData?.current_state, currentUserRole]);


  if (participantsDataQuery.isError) {
    return <View>
      <Text>Loading</Text>
      <Redirect href={PAGES.HOME} />
    </View>
  } else if (!participantsDataQuery.data) {
    return <View>
      <Text>Loading</Text>
      <LoadingPage />
    </View>;
  }


  const handleSendMessage = (message: string) => {
    sendMessage(message);
  };

  const handleBack = () => {
    router.back();
  };


  const handleCall = () => {
    //Alert.show("In app Calling", "WIP - coming soon", undefined, 'info');

    Linking.openURL(`tel:${participantsDataQuery.data?.phone_number}`);
  };

  console.log("CHAT PARAMS", { room_id, sp, su, lead_id });

  return (
    <View style={tw`bg-${primary} flex-1`}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView style={tw`flex-1`} behavior="padding">
          <ChatHeader
            onBack={handleBack}
            onCall={handleCall}
            personName={participantsDataQuery.data?.full_name || "Chat Particiant"}
            personService={participantservice}
            personImage={participantsDataQuery.data?.profile_image_url}
          />
          <MessageList
            messages={messages}
            leadId={lead_id}
            chatRoomId={room_id}
            onLoadMore={loadMoreMessages}
            isAwarded={isAwarded}
          />
          <ChatInput onSendMessage={handleSendMessage} />
        </KeyboardAvoidingView>
      </SafeAreaView>
      <RatingsCard
        visible={showRatingCard}
        provider_id={sp}
        lead_id={lead_id}
        onClose={() => setShowRatingCard(false)}
      />
    </View>
  );
}
