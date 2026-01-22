import React from "react";
import { useRouter } from "expo-router";
import tw from "@/libs/twrnc";
import { useThemeStr, useUserStore } from "@/store";
import { usePublicServiceUser } from "@/modules/auth/hooks";
import { useChatRoom, useCreateChatRoom } from "@/modules/chat/hooks/useChatQueries";
import { usePromptOverlayStore } from "@/store/prompt-overlay-store";
import { navigateToChatRoom } from "@/modules/chat/utils/navigateToChatRoom";
import { Lead } from "../../types";
import { useGetLeadById, useGetLeadByPurchases } from "../../hooks";

import { LeadCardContainer } from "./LeadCardContainer";
import { LeadCardHeader } from "./LeadCardHeader";
import { LeadTitle } from "./LeadTitle";
import { LeadFooter } from "./LeadFooter";
import { LeadParticipantsAndControls } from "./LeadParticipantsAndControls";

interface SPPurchasedLeadCardProps {
  lead: Lead;
}

export const SPPurchasedLeadCard = ({ lead }: SPPurchasedLeadCardProps) => {
  const { data: fullLeadData } = useGetLeadById(lead.id);
  const theme = useThemeStr();
  const router = useRouter();
  const leadParticipant = useGetLeadByPurchases(lead?.id);
  const matchedCount = leadParticipant.data?.purchasers?.length || 0;
  const { data: serviceUser } = usePublicServiceUser(lead.service_user_id!, true);
  const addressString = lead?.location?.town;
  const profile = useUserStore((s) => s.profile);
  const { data: chatRoomData } = useChatRoom(lead.id, profile?.id!);
  const createRoomMutation = useCreateChatRoom();
  const { show: showPrompt } = usePromptOverlayStore();

  const handleViewMore = () => {
    router.push(`/sp/view-lead?leadId=${lead.id}`);
  };

  const handleMessage = async () => {
    let room_id = chatRoomData?.room_id;
    if (!lead || !serviceUser?.id || !profile?.id) return;
    if (!room_id) {
      try {
        const roomRes = await createRoomMutation.mutateAsync({
          lead_id: lead.id,
          provider_id: profile?.id!,
        });
        room_id = roomRes.room_id;
      } catch (e) {
        showPrompt(
          "Chat Room Creation",
          "Work In Progress\nProviders currently cannot initiate chat with Service Users. The Service User will have to initiate chat first.",
          [{ text: "OK", style: "default" }],
          "info"
        );
        return;
      }
    }

    navigateToChatRoom({
      leadId: lead.id,
      userId: serviceUser?.id!,
      providerId: profile?.id!,
      roomId: room_id,
    });
  };

  const leadDescription = lead.description?.at(0);

  return (
    <LeadCardContainer
      onPress={handleViewMore}
      variant="purchased"
    >
      {/* Header with User Info */}
      <LeadCardHeader
        timestamp={lead.created_at}
        createdAt={lead.created_at}
        showUserInfo
        userName={serviceUser?.full_name}
        avatarUrl={serviceUser?.profile_image_url || undefined}
        addressString={addressString}
        variant="full"
      />
      {/* Title */}
      <LeadTitle title={leadDescription || ""} size="sm" numberOfLines={1} />

      {/* Footer */}
      <LeadFooter>
        <LeadParticipantsAndControls
          matchedCount={matchedCount}
          actions={[
            {
              label: "Contact",
              icon: "send",
              iconType: "material",
              onPress: handleMessage,
            },
          ]}
        />
      </LeadFooter>
    </LeadCardContainer>
  );
};