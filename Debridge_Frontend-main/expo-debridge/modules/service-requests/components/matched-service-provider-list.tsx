import tw from "@/libs/twrnc";
import { useChatByLead, useCreateChatRoom } from "@/modules/chat/hooks/useChatQueries";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Purchaser } from "../types";
import MatchedServiceProvider from "./match-service-provider";
import MessageSelectButtons from "./message-select-buttons";
import { ScrollView } from "react-native-gesture-handler";
import { useCreateChatRoomAfterPurchase } from "../hooks";
import { useUserStore } from "@/store";
import { Hr } from "@/components";

interface MatchedServiceProviderListProps {
  leadPurchasers: Purchaser[];
  activeLeadId: string;
  onProviderPressed: (id: string) => void;
}

export const MatchedServiceProviderList = ({
  leadPurchasers,
  activeLeadId,
  onProviderPressed,
}: MatchedServiceProviderListProps) => {
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(
    null
  );

  const profile = useUserStore(s => s.profile);
  const createChatRoomMutation = useCreateChatRoom();

  const { data: chatRoom1 } = useChatByLead(activeLeadId, leadPurchasers?.at(0)?.provider_id!);
  const { data: chatRoom2 } = useChatByLead(activeLeadId, leadPurchasers?.at(1)?.provider_id!);
  const { data: chatRoom3 } = useChatByLead(activeLeadId, leadPurchasers?.at(2)?.provider_id!);

  useEffect(() => {
    const createChatRoomsForProviders = async () => {
      const providersNeedingChatRooms = [];

      // Check each provider for existing chat room
      if (leadPurchasers?.at(0)?.provider_id && !chatRoom1?.room_id) {
        providersNeedingChatRooms.push(leadPurchasers[0].provider_id);
      }

      if (leadPurchasers?.at(1)?.provider_id && !chatRoom2?.room_id) {
        providersNeedingChatRooms.push(leadPurchasers[1].provider_id);
      }

      if (leadPurchasers?.at(2)?.provider_id && !chatRoom3?.room_id) {
        providersNeedingChatRooms.push(leadPurchasers[2].provider_id);
      }

      // Create chat rooms for providers that need them
      for (const providerId of providersNeedingChatRooms) {
        if (!providerId || !profile?.id || !activeLeadId) continue;

        try {
          await createChatRoomMutation.mutateAsync({
            lead_id: activeLeadId,
            provider_id: providerId,
            //: profile.id, // Current user is the service user
          });
        } catch (error) {
          console.error(`Failed to create chat room for provider ${providerId}:`, error);
        }
      }
    };

    // Only run if we have purchasers and not currently creating
    if (leadPurchasers?.length > 0 && !createChatRoomMutation.isPending) {
      createChatRoomsForProviders();
    }
  }, [
    leadPurchasers,
    activeLeadId,
    profile?.id,
    chatRoom1?.room_id,
    chatRoom2?.room_id,
    chatRoom3?.room_id,
    createChatRoomMutation,
  ]);

  console.log("CHATROOMS", { chatRooms: { chatRoom1, chatRoom2, chatRoom3 } });
  const selectedChatRoom = [chatRoom1, chatRoom2, chatRoom3].find((chatRoom) => chatRoom?.provider_id === selectedProviderId);

  return (
    <>
      <ScrollView nestedScrollEnabled style={tw`gap-1  py-6 container flex-1 `}
        contentContainerStyle={tw`flex-grow gap-1 bg-primary/10 shadow-lg rounded-3xl overflow-hidde`}>
        {leadPurchasers?.map((sp, idx) => sp?.provider_id && (
          <View key={sp.provider_id}>
            <MatchedServiceProvider
              provider_id={sp.provider_id}
              key={sp.provider_id}
              onViewProfile={() => onProviderPressed(sp.provider_id)}
              isSelected={selectedProviderId === sp.provider_id}
              priceQuote={sp.provider_price_quote}
              onPress={() => {
                if (selectedProviderId === sp.provider_id) {
                  return onProviderPressed(sp.provider_id);
                }
                setSelectedProviderId(sp.provider_id);
              }}
            />
            {idx !== (leadPurchasers.length - 1) && <Hr style={tw`bg-sub-paragraph-light/25 mx-6`} />}
          </View>
        ))}

      </ScrollView>
      <View style={tw`py-4 `}>
        <MessageSelectButtons
          leadId={activeLeadId}
          providerId={selectedProviderId!}
          room_id={selectedChatRoom?.room_id || undefined}
        />
      </View>
    </>
  );
};

export default MatchedServiceProviderList;
