import React from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import tw from "@/libs/twrnc";
import { useUserStore } from "@/store";
import { usePublicServiceUser } from "@/modules/auth/hooks";

import { Lead } from "../../types";
import { LeadCardContainer } from "./LeadCardContainer";
import { LeadCardHeader } from "./LeadCardHeader";
import { LeadTitle } from "./LeadTitle";
import { LeadOutcomeSection } from "./LeadOutcomeSection";
import { LeadInfoBadges } from "../lead-info-badges";

interface SPOldLeadCardProps {
  lead: Lead;
}

export const SPOldLeadCard = ({ lead }: SPOldLeadCardProps) => {
  const router = useRouter();
  const { profile } = useUserStore();
  const { data: serviceUser } = usePublicServiceUser(lead.service_user_id!, true);
  const addressString = lead?.location?.town;

  const handleCardPress = () => {
    return;
    //router.push(`/sp/view-lead?leadId=${lead.id}`);
  };

  const description = lead.description?.[0] || "";

  // Derive outcome from lead status and awarded_provider_id
  let outcome: "expired" | "lost" | "converted";
  if (lead.status === "expired") {
    outcome = "expired";
  } else if (lead.awarded_provider_id) {
    outcome = lead.awarded_provider_id === profile?.id ? "converted" : "lost";
  } else if (lead.status === "completed") {
    outcome = "converted"; // assuming completed means converted
  } else {
    outcome = "expired"; // default
  }

  const rating = undefined; // Not available in Lead type, can be fetched separately if needed

  return (
    <LeadCardContainer onPress={handleCardPress} variant="old">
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
      <LeadTitle title={description} size="sm" />

      {/* Service Tags */}
      {lead.service_tag_id && (
        <View style={tw`px-4 mt-3  mb-2 opacity-50`}>
          <LeadInfoBadges
            serviceTagId={lead.service_tag_id}
            leadType={lead.lead_type}
          />
        </View>
      )}

      {/* Outcome Section */}
      <LeadOutcomeSection outcome={outcome} rating={rating} />
    </LeadCardContainer>
  );
};
