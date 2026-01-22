import { HomeHeader, TabNavigation } from "@/components";
import tw from "@/libs/twrnc";
import { useLocationStore, useUserStore } from "@/store";
import { View } from "react-native";
import { router, useRouter } from "expo-router";
import React, { useEffect , useRef, useState } from "react";

import { useProcessPendingTags } from "@/hooks/useProcessPendingTags";
import { useScroll } from "@/hooks/useScroll";
import { useProviderServiceTags } from "@/modules/profile/hooks/useServiceTags";

import {
  LeadPageConfig,
  LeadsPager,
  SPActiveLeadCard,
  SPOldLeadCard,
} from "@/modules/service-requests/components";
import {
  useActiveProviderLeads,
  useAvailableLeads,
  useAwardedOngoingLeads,
  useOldLeads,
  usePurchasedLeads
} from "@/modules/service-requests/hooks";
import { Lead } from "@/modules/service-requests/types";
import PagerView from "react-native-pager-view";
import { SharedValue } from "react-native-reanimated";
import { usePrimaryColor, useHeadingColor } from "@/hooks/useThemeStyles";
import { useProviderProfileCheck } from "@/hooks/useProviderProfileCheck";
import { PAGES } from "@/consts/pages";


const NEARBY_LEADS_RADIUS_KM = 30;//km ;

export default function Home(): React.ReactElement {
  const { scrollY, scrollHandler } = useScroll();
  const profile = useUserStore((s) => s.profile);
  const primary = usePrimaryColor();
  const heading = useHeadingColor();

  const {
    data: avalableLeads,
    isLoading: isLoadingAvailable,
    error: availableLeadsError,
    refetch: refetchAvailable,
  } = useAvailableLeads({ providerId: profile?.id });

  const {
    data: purchasedLeads,
    isLoading: isLoadingPurchased,
    error: purchasedLeadsError,
    refetch: refetchPurchased,
  } = usePurchasedLeads();

  const locationStore = useLocationStore();
  const {
    data: nearbyLeads,
    isLoading: isLoadingNearby,
    error: nearbyLeadsError,
    refetch: refetchNearby,
  } = useAvailableLeads(
    locationStore.isEnabled ? {
      providerId: profile?.id,
      longitude: locationStore.longitude!,
      latitude: locationStore.latitude!,
      radiusKm: NEARBY_LEADS_RADIUS_KM,
    } : undefined,
  );

  /*
  console.log("SP HOME PAGE", {
    avalableLeads,
    purchasedLeads,
    nearbyLeads,
  })
  */

   const FilterPurchased = (item: Lead): boolean =>
     !purchasedLeads?.some((p) => p.id === item.id);
   const FilterExpired = (item: Lead): boolean => item.status !== "expired";
   const FilterSelfCreated = (item: Lead): boolean =>
     item.service_user_id !== profile?.id;
   // const FilterServiceTag = (item: Lead): boolean => item.service_tag_id === serviceTag?.id;
  const refetchAll = async () => {
    return await Promise.all([
      refetchAvailable(),
      refetchPurchased(),
      refetchNearby(),
    ]);
  };

  const leadPages: LeadPageConfig[] = [
    /*{
      key: "my-leads",
      label: "My Leads",
      title: "My Leads",
      description: "View the leads you've purchased and are currently working on.",
      loading: isLoadingPurchased,
      error: purchasedLeadsError?.message,
      list: purchasedLeads?.filter(FilterExpired),
      refetch: refetchAll,
      render: (item: Lead) => {
        return <SPPurchasedLeadCard lead={item} />;
      },
    },*/
    {
      key: "nearby",
      label: "Find Jobs Near You",
      title: "Nearby Requests",
      description: "Find clients near your current location.",
      loading: isLoadingNearby,
      error: nearbyLeadsError?.message,
       list: locationStore.isEnabled ? nearbyLeads?.filter(FilterPurchased).filter(FilterExpired).filter(FilterSelfCreated) : [],
      refetch: refetchAll,

    },
    /*
    {
      key: "all",
      label: "Most Recent",
      title: "Hot Leads",
      description: "Get the newest service requests available for you",
      loading: isLoadingAvailable,
      error: availableLeadsError?.message,
      list: avalableLeads?.filter(FilterPurchased),
      refetch: refetchAll,
    },
    */
  ];

  const [activeTab, setActiveTab] = useState<string>(leadPages[0].key);
  const pagerRef = useRef<PagerView>(null);

  const chipsOptions = leadPages.map((page) => ({
    value: page.key,
    display: page.label,
  }));

  const handleChipSelect = (val: React.Key): void => {
    const idx = leadPages.findIndex((p) => p.key === val);
    if (idx !== -1) {
      setActiveTab(leadPages[idx].key);
      pagerRef.current?.setPage(idx);
    }
  };

  const handlePageSelected = (e: any): void => {
    const idx = e.nativeEvent.position;
    setActiveTab(leadPages[idx].key);
  };

  return (
    <View style={tw`bg-page-light flex-1`}>
  
      <HomeHeader scrollY={scrollY as SharedValue<number>} />

      <View style={tw`flex-1`}>
        { /* 
           <TabNavigation
          chipsOptions={chipsOptions}
          activeTab={activeTab}
          onChipSelect={handleChipSelect}
          scrollY={scrollY as SharedValue<number>}
        />
        */}
        <LeadsPager
          leadPages={leadPages}
          activeTab={activeTab}
          onPageSelected={handlePageSelected}
          //scrollHandler={scrollHandler}
          actionButtonText="View my leads"
          actionButtonOnPress={() => router.push(PAGES.SP_ACTIVITY)}
          pagerRef={pagerRef}
        />
      </View>
    </View>
  );
}




















