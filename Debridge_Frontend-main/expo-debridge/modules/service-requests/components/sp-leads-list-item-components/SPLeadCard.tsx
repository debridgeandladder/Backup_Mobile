import React, { useCallback, useMemo } from "react";
import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import tw from "@/libs/twrnc";
import { useLocationStore, useThemeStr } from "@/store";
import { Lead } from "../../types";
import { useGetLeadByPurchases } from "../../hooks";
import { LeadCardContainer } from "./LeadCardContainer";
import { LeadCardHeader } from "./LeadCardHeader";
import { LeadTitle } from "./LeadTitle";
import { LeadLocation } from "./LeadLocation";
import { LeadFooter } from "./LeadFooter";
import { LeadParticipantsAndControls } from "./LeadParticipantsAndControls";
import { LeadInfoBadges } from "../lead-info-badges";

import { getPreciseDistance } from "geolib";
import { PAGES } from "@/consts/pages";

interface SPLeadCardProps {
  lead: Lead;
}

export const SPLeadCard = ({ lead }: SPLeadCardProps) => {
  const theme = useThemeStr();
  const router = useRouter();
  const leadParticipant = useGetLeadByPurchases(lead.id);
  const matchedCount = leadParticipant.data?.purchasers?.length || 0;
  const totalProviders = 3;

  const leadId = (lead?.id === 'undefined') ? null : lead?.id;


const handleBuyLead = () => {
  if (!leadId) return;
  console.log("BUTTON PRESSED", { leadId });
  router.push(`/sp/view-lead?leadId=${encodeURIComponent(leadId)}`);
};

const handleCardPress = () => {
  if (!leadId) return;
  console.log("CARD PRESSED", { leadId });
  router.push(`/sp/view-lead?leadId=${encodeURIComponent(leadId)}`);
};

  const description = lead.description?.[0] || "";
  const addressString = lead.location.town
  const myLocation = useLocationStore();
  const distText = useMemo(() => {
    if (!myLocation.isEnabled || !myLocation.latitude || !myLocation.longitude) return
    const meters = getPreciseDistance(
      { latitude: myLocation.latitude!, longitude: myLocation.longitude! },
      { latitude: lead.location?.latitude, longitude: lead.location?.longitude }
    );

    const km = meters / 1000;
    if (km < 1) return `${meters.toFixed(0)}m`
    return `${km}km`;
  }, [myLocation])
  return (
    <LeadCardContainer onPress={handleCardPress}>
      {/* Header */}
      <LeadCardHeader
        distance={distText}
        timestamp={lead.created_at}
        createdAt={lead.created_at}
      />

      {/* Title */}
      <LeadTitle title={description} />

      {/* Location */}
      <View style={tw`px-4 mb-2 mt-3`}>
        <LeadLocation
          addressString={addressString}
          fallbackText={lead?.location?.town}
        />
      </View>

      {/* Service Tags */}
      {lead.service_tag_id && (
        <View style={tw`px-4`}>
          <LeadInfoBadges
            serviceTagId={lead.service_tag_id}
            leadType={lead.lead_type}
          />
        </View>
      )}

      {/* Footer */}
      <LeadFooter>
        <LeadParticipantsAndControls
          matchedCount={matchedCount}
          totalProviders={totalProviders}
          handleViewLead={handleBuyLead}
        />
      </LeadFooter>
    </LeadCardContainer>
  );
};
