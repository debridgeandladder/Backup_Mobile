
import { logMessage } from "@/libs";
import tw from "@/libs/twrnc";
import { useActiveLeadStore } from "@/store/active-lead-store";
import { useSidebarStore } from "@/store/sidebar-store";
import { router } from "expo-router";
import React, { useCallback, useRef } from "react";
import { ActivityIndicator, Modal, Pressable, Text, View, useWindowDimensions } from "react-native";
import ActiveLeadSheet from "./active-lead-sheet";
import {
  useActiveLead,
  useBottomSheetVisibility,
  useBottomSheetVisibilityCalculation,
  useLeadClosure,
  useLeadMessages,
  usePostingStatusOverride,
} from "./active-lead-hooks";
import { ConnectedProvidersContent } from "./connected-providers-content";
import { PostingStatusContent } from "./posting-status-content";
import { useLeadAwarded } from "../hooks";
import { LoadingPage } from "@/components";
import BridgexLogoSmall from "@/components/bridgex-logo-small";
import { PostingStatus } from "../types";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import BottomSheet, { BottomSheetBackdrop, BottomSheetView } from "@gorhom/bottom-sheet";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated from "react-native-reanimated";

// ============================================================================
// MAIN COMPONENT
// ============================================================================

interface ActiveLeadCardProps {
  postingStatus: PostingStatus;
}

export const ActiveLeadCard: React.FC<ActiveLeadCardProps> = ({
  postingStatus,
}) => {

  const {
    activeLeadId,
    activeLead,
    leadPurchases,
    visible,
    connectingProviders,
    connectedProviders,
    isLoading: isLoadingActiveLead,
    refreshActiveLead,
  } = useActiveLead(postingStatus);

  const { preRequestHeading, preRequestSubText } = useLeadMessages(
    connectingProviders,
    connectedProviders,
    postingStatus,
    activeLead
  );

  const { handleCancelPressed } = useLeadClosure(activeLeadId!, connectedProviders, refreshActiveLead);
  const { visibleOverride, setVisibleOverride } = useBottomSheetVisibility();
  const { showPostingStatusOverride } = usePostingStatusOverride(connectedProviders);

  const activeLeadVisibleExternalOverride = useActiveLeadStore((s) => s.activeLeadVisibleExternalOverride);
  const sidebarOpen = useSidebarStore((s) => s.isOpen);

  const isPosting = postingStatus && showPostingStatusOverride;

  const isBottomSheetVisible = useBottomSheetVisibilityCalculation(
    visible && (isLoadingActiveLead || Boolean(activeLead) || Boolean(isPosting)),
    visibleOverride,
    activeLeadVisibleExternalOverride,
    sidebarOpen
  );
  const SCREEN_HEIGHT = useWindowDimensions().height

  // Auto-navigate to job-in-progress when lead gets awarded
  useLeadAwarded();




  const showFull = connectedProviders > 0 && !isPosting;

  const handleProviderPressed = (id: string) => {
    router.push(`/provider/${id}?leadId=${activeLeadId}`);
    setVisibleOverride(false);
  };

  logMessage("ACTIVELEADCARD", "ACTIVELEAD", { postingStatus, activeLead });
  logMessage("ACTIVELEADCARD", "Visibility", {
    isBottomSheetVisible,
    activeLeadId,
  });

  const bottomSheetRef = useRef<BottomSheet>(null);

  const handleSheetChanges = useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  const heading = !showFull ? "" : activeLead?.awarded_provider_id ? "Job in Progress" : "Select a service Provider"

  const onClose = useSidebarStore((s) => s.toggleSidebar);


  return (
    <>
      <Modal visible={isBottomSheetVisible} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent >
        {/* Backdrop */}
        <Animated.View
          style={[
            tw`absolute inset-0`,
            //backdropAnimatedStyle,
          ]}
        >
          <Pressable
            style={tw`flex-1`}
            onPress={onClose}
          />
        </Animated.View>

        <GestureHandlerRootView style={tw`flex-1`}>
          <BottomSheet
            onClose={onClose}
            ref={bottomSheetRef}
            onChange={handleSheetChanges}
            containerStyle={tw` border border-primary rounded-3xl shadow-2xl`}
            handleIndicatorStyle={tw`my-2 w-[20%] bg-sub-paragraph-light/40`}
            backdropComponent={(props) => (
              <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1} // hide when sheet closes
                appearsOnIndex={0}     // show when sheet opens
                opacity={0.5}          // dim amount
                pressBehavior={'close'}
                onPress={onClose}
              />
            )}
          >
            <BottomSheetView style={tw`flex-1`}>
              {heading && (
                <Text style={tw`text-xl font-semibold text-heading-light text-center flex-1`}>
                  {heading}
                </Text>
              )}
              <SafeAreaView style={tw`flex-1`} edges={{ top: 'off', bottom: 'maximum' }}>
                {isLoadingActiveLead ?
                  <View>
                    <BridgexLogoSmall />
                    <ActivityIndicator size="large" color={tw.color('primary')} />
                  </View>
                  : (
                    !showFull ? (
                      <PostingStatusContent
                        activeLead={activeLead}
                        preRequestHeading={preRequestHeading}
                        preRequestSubText={preRequestSubText}
                        posting_status={postingStatus}
                        connectingProviders={connectingProviders}
                        connectedProviders={connectedProviders}
                        onCancelPressed={handleCancelPressed}
                      />
                    ) : activeLead ? (
                      <ConnectedProvidersContent
                        activeLead={activeLead}
                        activeLeadId={activeLeadId!}
                        leadPurchases={leadPurchases}
                        onProviderPressed={handleProviderPressed}
                      />
                    ) : null
                  )
                }
              </SafeAreaView>
            </BottomSheetView>
          </BottomSheet>
        </GestureHandlerRootView>
      </Modal>
      {/*
    <ActiveLeadSheet
      visible={isBottomSheetVisible}
      onClose={onClose}
      snapPoints={[sheetHeight]}

      heading={!showFull ? "" : activeLead?.awarded_provider_id ? "Job in Progress" : "Select a service Provider"}
      style={tw` border border-primary rounded-3xl shadow-2xl`}
      bgStyle={tw`bg-page-light`}
    >
      
      <Text>TEST</Text>
    </ActiveLeadSheet>
    */}
    </>
  );
};
