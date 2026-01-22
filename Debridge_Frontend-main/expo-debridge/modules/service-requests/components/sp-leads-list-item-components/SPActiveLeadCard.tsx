import React, { useEffect } from "react";
import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import tw from "@/libs/twrnc";
import { useThemeStr, useUserStore } from "@/store";
import { usePublicServiceUser } from "@/modules/auth/hooks";
import { useChatRoom, useCreateChatRoom } from "@/modules/chat/hooks/useChatQueries";
import { usePromptOverlayStore } from "@/store/prompt-overlay-store";
import { navigateToChatRoom } from "@/modules/chat/utils/navigateToChatRoom";

import { Lead } from "../../types";
import { useGetLeadByPurchases, useGetLeadById } from "../../hooks";
import { useCreateSTSMutation, useSTSByLead } from "@/modules/chat/hooks/sts-hooks";
import { STSState } from "@/modules/chat/types/sts";
import { LeadCardContainer } from "./LeadCardContainer";
import { LeadCardHeader } from "./LeadCardHeader";
import { LeadTitle } from "./LeadTitle";
import { LeadProgressBar } from "./LeadProgressBar";
import { LeadStatusChip } from "./LeadStatusChip";
import { LeadInfoBadges } from "../lead-info-badges";
import { LeadFooter } from "./LeadFooter";
import { LeadParticipantsAndControls } from "./LeadParticipantsAndControls";

interface SPActiveLeadCardProps {
  lead: Lead;
}

export const SPActiveLeadCard = ({ lead }: SPActiveLeadCardProps) => {
  const theme = useThemeStr();
  const router = useRouter();
  const { data: serviceUser } = usePublicServiceUser(lead.service_user_id!, true);
  const addressString = lead?.location?.town;
  const leadParticipant = useGetLeadByPurchases(lead?.id);
  const matchedCount = leadParticipant.data?.purchasers?.length || 0;
  const totalProviders = 3;
  const profile = useUserStore((s) => s.profile);
  const { data: chatRoomData } = useChatRoom(lead.id, profile?.id!);
  const createRoomMutation = useCreateChatRoom();
  const { show: showPrompt } = usePromptOverlayStore();
  const { data: stsData } = useSTSByLead(lead.id, { staleTime: 1000, refetchInterval: 5000 });
  const createSTSMutation = useCreateSTSMutation();
  const { data: fullLeadData, refetch: refetchLead } = useGetLeadById(lead.id, { enabled: !!stsData && !!lead });


  const isOngoing = (lead.awarded_provider_id && lead.awarded_provider_id === profile?.id) ||
    (fullLeadData?.awarded_provider_id && fullLeadData.awarded_provider_id === profile?.id);
  useEffect(() => {
    const createSTSIfNeeded = async () => {
      if (isOngoing && !stsData && !createSTSMutation.isPending && chatRoomData?.room_id) {
        try {
          await createSTSMutation.mutateAsync({
            lead_id: lead.id,
            chat_room_id: chatRoomData.room_id,
            service_user_id: lead.service_user_id!,
            service_provider_id: profile?.id!,
          });
        } catch (error) {
          console.error("Failed to create STS:", error);
        }
      }
    };

    createSTSIfNeeded();
  }, [isOngoing, stsData, chatRoomData?.room_id, lead.id, lead.service_user_id, profile?.id, createSTSMutation]);


  // Map STS state to progress bar stages
  const getCurrentStage = (): "assigned" | "on_site" | "completed" => {
    if (!stsData?.current_state) return "assigned";

    switch (stsData.current_state) {
      case STSState.ONSITE:
        return "on_site";
      case STSState.COMPLETED:
        return "completed";
      case STSState.INITIATED:
      default:
        return "assigned";
    }
  };

  const currentStage = getCurrentStage();

  const handleCardPress = () => {
    if (isOngoing) {
      handleMessage();
    } else {
      if (!lead?.id || lead?.id === 'undefined') return;
      console.log("CARD PRESSED", { leadId: lead.id });
      router.push(`/sp/view-lead?leadId=${lead.id}`);
    }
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
          "Providers currently cannot initiate chat with Service Users. The Service User will have to initiate chat first.",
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

  const description = lead.description?.[0] || "";

  return (
    <LeadCardContainer
      onPress={handleCardPress}
      variant="active"
    >
      {/* Header with User Info and Status Chip */}
      <View style={tw`px-4 flex-row justify-between items-start mb-1`}>
        <View style={tw`flex-1`}>
          <LeadCardHeader
            timestamp={lead.created_at}
            createdAt={lead.created_at}
            showUserInfo
            userName={serviceUser?.full_name}
            avatarUrl={serviceUser?.profile_image_url || undefined}
            addressString={addressString}
            variant="full"
            hideTimestamp={!!isOngoing}
          />
        </View>
        {isOngoing && < LeadStatusChip status="ongoing" />}
      </View>

      {/* Title */}
      <LeadTitle title={description} size="sm" />

      {/* Service Tags */}
      {lead.service_tag_id && (
        <View style={tw`px-4 mt-3`}>
          <LeadInfoBadges
            serviceTagId={lead.service_tag_id}
            leadType={lead.lead_type}
          />
        </View>
      )}

      {/* Footer */}
      <LeadFooter>
        {isOngoing ? (
          <LeadProgressBar currentStage={currentStage} leadId={lead.id} />
        ) : (
          <LeadParticipantsAndControls
            matchedCount={matchedCount}
            totalProviders={totalProviders}
            leadId={lead.id!}
            providerId={profile?.id!}
            handleMessage={handleMessage}
          />
        )}
      </LeadFooter>
    </LeadCardContainer>
  );
};

