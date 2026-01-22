import { HomeHeader, TabNavigation } from "@/components";
import tw from "@/libs/twrnc";
import { useUserStore } from "@/store";
import { View } from "react-native";

import { useProcessPendingTags } from "@/hooks/useProcessPendingTags";
import { useScroll } from "@/hooks/useScroll";
import {
  LeadPageConfig,
  LeadsPager,
  SPActiveLeadCard,
  SPOldLeadCard,
} from "@/modules/service-requests/components";
import {
  useActiveProviderLeads,
  useAwardedOngoingLeads,
  useOldLeads,
  usePurchasedLeads
} from "@/modules/service-requests/hooks";
import { Lead } from "@/modules/service-requests/types";
import React, { useMemo, useRef, useState } from "react";
import PagerView from "react-native-pager-view";
import { SharedValue, useSharedValue } from "react-native-reanimated";
import { LEAD_STATUSES } from "@/modules/service-requests/constants/lead-consts";
import { usePrimaryColor, useHeadingColor } from "@/hooks/useThemeStyles";
import { useActiveLead } from "@/modules/service-requests/components/active-lead-hooks";
import { router } from "expo-router";
import { PAGES } from "@/consts/pages";


export default function Activity(): React.ReactElement {
  const { scrollY, scrollHandler } = useScroll();
  const profile = useUserStore((s) => s.profile);
  const primary = usePrimaryColor();
  const heading = useHeadingColor();

  const {
    data: awardedOngoingLeads,
    isLoading: isLoadingAwardedOngoing,
    error: awardedOngoingLeadsError,
    refetch: refetchAwardedOngoing,
  } = useAwardedOngoingLeads();
  const {
    data: activeLeads,
    isLoading: isLoadingActiveLeads,
    error: activeLeadsError,
    refetch: refetchActive,
  } = useActiveProviderLeads();
  const {
    data: oldLeads,
    isLoading: isLoadingOld,
    error: oldLeadsError,
    refetch: refetchOld,
  } = useOldLeads();

  console.log("SP ACTIVITY PAGE", {
    awardedOngoingLeads,
    oldLeads,
    activeLeads,
  })

  const activeLeadsList = useMemo(() => {
    if (!activeLeads && !awardedOngoingLeads) return [];
    if (!activeLeads) return awardedOngoingLeads;
    if (!awardedOngoingLeads) return activeLeads;
    const leads = [...awardedOngoingLeads, ...activeLeads].reduce((acc, lead,) => {
      acc[lead.id] = lead as Lead;
      return acc;
    }, {} as Record<string, Lead>);
    return Object.values(leads);
  }, [activeLeads, awardedOngoingLeads]);

  useProcessPendingTags(profile?.id, profile?.role);

  const refetchAll = async () => {
    return await Promise.all([
      refetchAwardedOngoing(),
      refetchOld(),
      refetchActive(),
    ]);
  };

  const leadPages: LeadPageConfig[] = [
    {
      key: "active",
      label: "Active",
      title: "Active Leads",
      description: "Your active and awarded leads.",
      loading: isLoadingAwardedOngoing || isLoadingActiveLeads,
      error: awardedOngoingLeadsError?.message || activeLeadsError?.message,
      list: activeLeadsList,
      refetch: refetchAll,
      render: (item: Lead) => {
        return <SPActiveLeadCard lead={item} />;
      },
    },
    {
      key: "history",
      label: "History",
      title: "Lead History",
      description: "Your old purchased leads.",
      loading: isLoadingOld,
      error: oldLeadsError?.message,
      list: oldLeads,
      refetch: refetchAll,
      render: (item: Lead) => {
        return <SPOldLeadCard lead={item} />;
      },
    },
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
      <HomeHeader scrollY={scrollY} />

      <View style={tw`flex-1`}>
        <TabNavigation
          chipsOptions={chipsOptions}
          activeTab={activeTab}
          onChipSelect={handleChipSelect}
          scrollY={scrollY as SharedValue<number>}
        />
        <LeadsPager
          leadPages={leadPages}
          activeTab={activeTab}
          onPageSelected={handlePageSelected}
          pagerRef={pagerRef}
          scrollHandler={scrollHandler}
          actionButtonText="Find new leads"
          actionButtonOnPress={() => router.push(PAGES.HOME)}
        />
      </View>
    </View>
  );
}
