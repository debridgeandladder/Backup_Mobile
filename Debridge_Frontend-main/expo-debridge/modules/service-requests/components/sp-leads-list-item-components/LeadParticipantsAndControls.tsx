import React from "react";
import { View } from "react-native";
import tw from "@/libs/twrnc";
import { LeadCompetitorsBadge } from "../lead-competitors-badge";
import { ActionButton } from "./ActionButton";
import { useChatByLead, useChatRoom } from "@/modules/chat/hooks/useChatQueries";
import { useRouter } from "expo-router";
import { useGetLeadByPurchases } from "../../hooks";
import { Ionicons } from "@expo/vector-icons";

interface LeadParticipantsAndControlsProps {
  matchedCount: number;
  totalProviders?: number;
  leadId: string;
  providerId: string;
  handleMessage: () => void;
  handleViewLead: () => void;
}

export const LeadParticipantsAndControls = ({
  matchedCount,
  totalProviders,
  leadId,
  providerId,
  handleMessage,
  handleViewLead,
}: LeadParticipantsAndControlsProps) => {
  const router = useRouter();

  const { data: chatRoomData, isError } = useChatByLead(leadId, providerId, {
    staleTime: 1000,
    refetchInterval: 3500,
  });

  const { data: purchasers } = useGetLeadByPurchases(leadId);
  const isPurchaser = purchasers?.purchasers.find((p) => p.provider_id === providerId);
  console.log("chatRoomData", chatRoomData);

  const action = chatRoomData?.room_id ? {
    label: "Message",
    icon: "send",
    iconType: "material" as const,
    onPress: handleMessage,
  } : {
    label: isPurchaser ? "View" : "Unlock Lead",
    icon: isPurchaser ? "chevron-forward" : "lock-closed",
    iconType: "ionicons" as const,
    onPress: handleViewLead,
  };

  return (
    <>
      <LeadCompetitorsBadge
        matchedCount={matchedCount}
        totalProviders={totalProviders}
      />
      <View style={tw`flex-row items-center gap-2`}>
        <ActionButton
          label={action.label}
          icon={action.icon}
          iconType={action.iconType}
          onPress={action.onPress}
        />
      </View>
    </>
  );
};
