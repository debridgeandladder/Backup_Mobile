import BigIconText from "@/components/big-icon-text";
import tw from "@/libs/twrnc";
import { useThemeStr } from "@/store/theme-store";
import React, { useState } from "react";
import { ActivityIndicator, RefreshControl, Text, TouchableOpacity, View } from "react-native";
import Animated, { ZoomIn, ZoomOut } from "react-native-reanimated";
import LeadListItem, { LeadPageConfig } from "./lead-list-item";
import ListHeader from "./list-header";
import { useDynamcicColors } from "@/hooks/useThemeStyles";
import { SETTINGS_KEYS, useLocationStore, useSettingsStore } from "@/store";
import { Button } from "@/components";

export interface LeadsFlatListProps {
  page: LeadPageConfig;
  activeTab: string;
  scrollHandler: (event: any) => void;
  
  actionButtonText?: string;
  actionButtonOnPress?: () => void;

}

export default function LeadsFlatList({
  page,
  activeTab,
  scrollHandler,
  actionButtonText,
  actionButtonOnPress,
}: LeadsFlatListProps): React.ReactElement {
  const theme = useThemeStr();
  const leadsToShow = page.list;
  const isLoading = page.loading;
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    console.log("RE-RE-RE-???")
    if (!page.refetch) return;
    console.log("RE-RE-RE-FRESH")

    setRefreshing(true);
    try {
      await page.refetch();
    } catch (error) {
      console.error("Error refreshing leads:", error);
    } finally {
      setRefreshing(false);
    }

    console.log("RE-RE-RE-FRESH:COMPLETE")
  };

  const isLocationEnabled = useLocationStore(s => s.isEnabled);

  // Custom empty messages for each page
  const getEmptyMessage = (): { icon: string; text: string } => {
    switch (page.key) {
      case "my-leads":
        return {
          icon: "briefcase-outline",
          text: "You haven't purchased any leads yet.\nBrowse nearby or hot leads to get started!",
        };
      case "nearby":
        return {
          icon: "location-outline",
          text: "No nearby service requests found."//\nTry checking the Hot Leads section!"
        };
      case "all":
        return {
          icon: "flame-outline",
          text: "No leads available at the moment.\nCheck back soon for new opportunities!",
        };
      default:
        return {
          icon: "search-outline",
          text: "No leads found.",
        };
    }
  };

  const emptyState = getEmptyMessage();
  const { primary } = useDynamcicColors();

  const setSettings = useSettingsStore(s => s.setSetting);
  const enableLocationSetting = () => {
    setSettings(SETTINGS_KEYS.LOCATION, true);
  }
  return (
    <Animated.FlatList
      style={tw`(pt-30) pt-10 flex-1`}
      key={page.key}
      onScroll={activeTab === page.key ? scrollHandler : undefined}
      scrollEnabled={activeTab === page.key}
      data={leadsToShow || Array(5).fill(null)}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          style={[tw`hidden`, { visibility: 'hidden' }]}
          onRefresh={handleRefresh}
          progressViewOffset={80}
        />

      }
      ListHeaderComponent={
        <>
          {(refreshing) && (
            <Animated.View entering={ZoomIn} exiting={ZoomOut} style={tw`pt-8 py-2`}>
              <ActivityIndicator size="small" color={tw.color(primary)!} />
            </Animated.View>
          )}

          <ListHeader title={page.title} description={page.description} />
        </>
      }
      StickyHeaderComponent={() => (
        <View style={tw`bg-page-light pt-2`}>
          <ListHeader title={page.title} description={page.description} />
        </View>
      )}
      ListEmptyComponent={
        !isLoading ? (
          <View style={tw`centered`} >
            <BigIconText
              icon={emptyState.icon}
              text={emptyState.text}
              iconSize={72}
            />
            {(page.key === 'nearby' && !isLocationEnabled) ?
              <Button onPress={enableLocationSetting} style={tw`px-12`} text="Enable Location" type="primary" small pill />
              :
              <Button
                onPress={actionButtonOnPress || handleRefresh}
                style={tw`px-12 mt-4`}
                text={actionButtonText || 'Refresh'}
                type="bordered"
                small
                pill
              />
            }
          </View>
        ) : null
      }
      renderItem={({ item, index }) => (
        <LeadListItem
          item={item}
          index={index}
          isLoading={isLoading}
          page={page}
        />
      )}
      contentContainerStyle={tw`gap-2 pb-30 container`}
      showsVerticalScrollIndicator={false}
    />
  );
}
