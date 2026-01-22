import { Avatar, Button } from "@/components";
import { useDynamcicColors } from "@/hooks/useThemeStyles";
import tw from "@/libs/twrnc";
import { useUserRole } from "@/modules/auth/hooks";
import { UserRole } from "@/modules/auth/types";
import { requestKeys, useAwardLeadMutation, useGetLeadById } from "@/modules/service-requests/hooks";
import { useLoadingOverlay, usePromptOverlayStore, useUserStore } from "@/store";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { ChatRoomPageLocalParams } from "../types";
import { useThemeStrs } from "@/store/theme-store";
import { useQueryClient } from "@tanstack/react-query";
import { useCreateSTSMutation } from "../hooks";

interface ChatHeaderProps {
  onBack: () => void;
  onCall?: () => void;
  personName: string;
  personService: string;
  personImage?: string;
}

export const ChatHeader = ({
  personName,
  personService,
  personImage,
  onBack,
}: ChatHeaderProps) => {

  const { theme } = useThemeStrs();
  const { primary, heading } = useDynamcicColors();
  const Alert = usePromptOverlayStore();
  const awardLeadMutation = useAwardLeadMutation();
  const Loading = useLoadingOverlay()
  const { lead_id, sp, room_id, su } = useLocalSearchParams<ChatRoomPageLocalParams>()

  const lead = useGetLeadById(lead_id);
  const role = useUserRole();
  const queryClient = useQueryClient();

  const createSTSMutation = useCreateSTSMutation();

  const profile = useUserStore(s => s.profile);
  const handleSelect = async () => {
    if (role !== UserRole.SERVICE_USER) return;
    try {
      Loading.show("Awarding lead to " + personName, 'Select Provider');
      await awardLeadMutation.mutateAsync({
        leadId: lead_id,
        providerId: sp,
      });
      await createSTSMutation.mutateAsync({
        lead_id: lead_id,
        chat_room_id: room_id,
        service_user_id: sp,
        service_provider_id: profile?.id!,
      });
      Alert.show("Lead Awarded", "Lead has been awarded to " + personName, undefined, "info");
    } catch (err) {
      Alert.show("Error", "Failed to award lead to " + personName, undefined, "error");
    }

    queryClient.invalidateQueries({ queryKey: requestKeys.activeUserLeads() });
    Loading.hide();
  };

  const viewProfile = () => {
    //@ts-ignore
    router.push("/provider/" + sp);
  };

  const viewLead = () => {
    //@ts-ignore
    router.push("/sp/view-lead?leadId=" + lead_id);
  };


  const rightHeaderIconClick = () => {
    if (role === UserRole.SERVICE_USER) {
      viewProfile();
    } else {
      viewLead();
    }
  };
  console.log("AWARDED:", lead.data?.awarded_provider_id);
  return (
    <Animated.View entering={FadeInUp.delay(500)} style={tw`container py-2 bg-page-${theme} border-b border-${primary}`}>
      <View style={tw`flex-row items-center`}>
        <TouchableOpacity onPress={onBack} style={tw`mr-4`}>
          <MaterialIcons
            name="chevron-left"
            size={24}
            color={tw.color(`sub-paragraph-${theme}`)}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={role === UserRole.SERVICE_USER ? viewProfile : undefined}
          style={tw`flex-1 gap-2 flex-row items-center`}>
          <Avatar size={"md"} firstname={personName} photoUrl={personImage} />
          <View style={tw`flex-1`}>
            <Text
              style={tw`font-semibold text-base text-${heading}-${theme}`}
              numberOfLines={1}
            >
              {personName}
            </Text>
            <Text
              style={tw`text-paragraph-${theme}/80 text-xs font-normal`}
              numberOfLines={2}
            >
              {personService}
            </Text>
          </View>
        </TouchableOpacity>

        {role === UserRole.SERVICE_USER && (!Boolean(lead.data?.awarded_provider_id)) ? (
          <Button
            type="primary"
            text={
              <View style={tw`flex-row gap-0.5 centered`}>
                <Text style={tw`text-base text-white`}>Award</Text>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={24}
                  color={tw.color("white")}
                />
              </View>
            }
            onPress={handleSelect}
            style={tw`rounded-xl`}
            textStyle={tw`text-base !py-0.5`}
          />
        ) : (
          <TouchableOpacity onPress={rightHeaderIconClick} style={tw`rounded-full centered w-[40px] h-[40px] `}>
            <Ionicons
              name={role === UserRole.SERVICE_USER ? "person-outline" : "list"}
              size={20}
              color={tw.color(`sub-paragraph-${theme}`)}
            />
          </TouchableOpacity>
        )}

      </View>
    </Animated.View>
  );
};
