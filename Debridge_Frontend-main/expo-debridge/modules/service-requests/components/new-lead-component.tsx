
import { logMessage } from "@/libs";
import tw from "@/libs/twrnc";
import { useAllServiceTags } from "@/modules/profile/hooks/useServiceTags";
import { useLocationStore, usePromptOverlayStore, useUserStore } from "@/store";
import {
  Ionicons,
  MaterialIcons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Pressable as RNPressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring
} from "react-native-reanimated";
import { useCreateRequestMutation, useLeadAwarded } from "../hooks";
import { ActiveLeadCard } from "./active-lead-card";
import NewLeadModal from "./new-lead-modal";
import { PostingStatus } from "../types";

const Pressable = Animated.createAnimatedComponent(RNPressable);

export const NewLead = () => {
  const router = useRouter();


  const handlePress = () => {
    //router.push("/su/create-request");
    setShowCreateLeadModal(true);
  };

  const [isPressed, setIsPressed] = React.useState(false);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: withSpring(isPressed ? 1.2 : 1.0, {
          damping: 20,
        }),
      },
    ],
  }));

  const [showCreateLeadModal, setShowCreateLeadModal] = React.useState(false);

  const profile = useUserStore((s) => s.profile);
  const createReqMutation = useCreateRequestMutation();

  const latitude = useLocationStore((s) => s.latitude);
  const longitude = useLocationStore((s) => s.longitude);
  const town = useLocationStore((s) => s.addressString);


  const Alert = usePromptOverlayStore();
  const user = useUserStore((s) => s.profile);
  const sTags = useAllServiceTags()

  const handleCreateLead = async (data: any) => {
    setIsPostingLead(true)
    const description = [data.description]
    if (data?.images instanceof Array)
      description.push(...data.images);
    const serviceName = sTags?.data?.find((tag) => tag.id === data.serviceType)?.name;
    try {
      const newLead = await createReqMutation.mutateAsync({
        description,
        title: serviceName + " service request",
        lead_type: data.urgency === "Yes" ? "urgent" : "flexible",
        price: 0,
        service_user_id: profile?.id!,
        service_tag_id: data.serviceType,
        // environment: data.environment!,
        location: {
          latitude: latitude!,
          longitude: longitude!,
          town: town!,
        },
      });
      logMessage("New lead", "lead", newLead)
      setShowCreateLeadModal(false);
    } catch (error: any) {
      Alert.show("Request Failed", "An error occured while posting your lead: \n" + error?.message, [
        {
          style: 'destructive',
          text: 'Cancel',
        },

        {
          style: 'default',
          text: 'Retry',
          onPress: () => handleCreateLead(data)
        }
      ], 'error')
      setIsPostingLead(false);
      throw error;
    }

  };


  const [isPostingLead, setIsPostingLead] = useState(false)

  let postingStatus: PostingStatus;
  if (isPostingLead)
    if (createReqMutation.isPending && !createReqMutation.isSuccess)
      postingStatus = 'posting'
    else if (createReqMutation.isSuccess)
      postingStatus = 'posted'

  return (
    <>
      <View
        style={tw`absolute elevation-[10000] centered z-[10000] bottom-22 right-4`}
      >
        <Pressable
          onPress={handlePress}
          onPressIn={() => setIsPressed(true)}
          onPressOut={() => setIsPressed(false)}
          style={[
            tw`w-[76px] h-[76px] border-[0.5px] border-primary/20 rounded-full items-center justify-center border-light bg-primary shadow-xl`,
            animatedStyle,
          ]}
        >
          {/*
          <View style={tw`bg-primary/90 absolute top-0 left-0 w-full h-full rounded-full -z-50`} />
          */}
          <Ionicons name="add" size={52} color={tw.color("white")} />
        </Pressable>
      </View>
      <NewLeadModal
        visible={showCreateLeadModal}
        onClose={() => setShowCreateLeadModal(false)}
        handleSubmit={handleCreateLead}
      />
      <ActiveLeadCard postingStatus={postingStatus!} />
    </>
  );
};
