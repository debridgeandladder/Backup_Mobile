
import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated from "react-native-reanimated";
import { usePublicProviderQuery } from "@/modules/profile/hooks/usePublicProvider";
import { useProviderServiceTags } from "@/modules/profile/hooks/useServiceTags";
import { Avatar, Button } from "@/components";
import tw from "@/libs/twrnc";
import { navigateToChatRoom } from "@/modules/chat/utils/navigateToChatRoom";
import { usePromptOverlay, useUserStore } from "@/store";
import { useChatByLead } from "@/modules/chat/hooks/useChatQueries";
import { warmUpAsync } from "expo-web-browser";

interface ProviderProfileViewProps {
  provider_id: string;
  leadId: string;
}

const AwardedServiceProvider: React.FC<ProviderProfileViewProps> = ({
  provider_id,
  leadId,
}) => {

  const Alert = usePromptOverlay();
  const providerProfile = usePublicProviderQuery(provider_id);
  const providerStag = useProviderServiceTags(provider_id);


  const profile = useUserStore(s => s.profile);
  const room_id = useChatByLead(leadId, provider_id).data?.room_id;


  if (!providerProfile.data) return <View />;

  const fullName = providerProfile.data.user.full_name;
  const photoUrl = providerProfile.data.user.profile_image_url;
  const rating = providerProfile.data.rating_percentage;
  const jobsCompleted = providerProfile.data.completed_jobs;
  const onlineStatus = providerProfile.data.is_online ? "Online" : "Offline";

  const profession =
    Number(providerStag.data?.length) > 0
      ? providerStag.data
      : [{ id: "1", name: "Plumber" }];

  const onMessage = () => {
    console.log("AwardedServiceProvider", "onMessage");
    navigateToChatRoom({
      leadId,
      userId: profile?.id!,
      providerId: provider_id,
      roomId: room_id!,
    });
  };
  const handleRate = () => {
    console.log("AwardedServiceProvider", "handleRate");
    Alert.show("Rate Provider", "Work in progress", undefined, "info");
  };
  return (
    <ScrollView
      contentContainerStyle={tw`items-center bg-page-light p-6 min-h-full`}
      showsVerticalScrollIndicator={false}
    >
      {/* Avatar */}
      <Avatar firstname={fullName || ""} photoUrl={photoUrl} size="2xl" />

      {/* Name + Rating */}
      <View style={tw`flex-row items-center justify-center gap-2 mt-3`}>
        <Text style={tw`font-semibold text-lg text-paragraph-light`}>
          {fullName}
        </Text>
        <View style={tw`flex-row items-center gap-1`}>
          <Ionicons name="star" size={16} color={tw.color("primary")} />
          <Animated.Text style={tw`text-sm font-medium text-primary`}>
            {rating}
          </Animated.Text>
        </View>
      </View>

      {/* Tags */}
      <View style={tw`flex-row flex-wrap justify-center gap-1 mt-3`}>
        {profession?.map((sTag) => (
          <Text
            key={sTag.id}
            style={tw`bg-soft-light rounded-full py-1 px-2 text-xs text-paragraph-light/90`}
          >
            {sTag.name}
          </Text>
        ))}
      </View>

      {/* Stats */}
      <View style={tw`mt-5 items-center`}>
        <Text style={tw`font-medium text-sm text-sub-paragraph-light/80`}>
          Completed{" "}
          <Text style={tw`font-semibold text-sm text-primary`}>
            {jobsCompleted}
          </Text>{" "}
          jobs
        </Text>

        <View style={tw`flex-row items-center gap-1 mt-1`}>
          {onlineStatus === "Online" && (
            <View style={tw`rounded-full bg-primary w-2 h-2`} />
          )}
          <Text
            style={tw`font-medium ${onlineStatus === "Online"
              ? "text-primary"
              : "text-sub-paragraph-light/50"
              } text-sm`}
          >
            {onlineStatus}
          </Text>
        </View>
      </View>

      {/* Message Button */}
      <Button
        text={
          <View style={tw`flex-row gap-0.5 centered`}>
            <Text style={tw`text-white text-center flex-1 font-semibold text-sm`}>Message</Text>
            <Ionicons
              name="send"
              size={20}
              color="white"
              style={tw``}
            />
          </View>
        }
        style={tw`w-full mt-4`}
        pill
        type="primary"
        onPress={onMessage}
      />
      <Button
        text={
          <View style={tw`flex-row gap-0.5 centered`}>
            <Text style={tw` text-center flex-1 font-semibold text-sm`}>Rate Provider</Text>
            <Ionicons
              name="star-outline"
              size={20}
              color="black"
              style={tw``}
            />
          </View>
        }
        style={tw`w-full mt-4 bg-card-light`}
        pill
        type="ghost"
        onPress={handleRate}
      />
    </ScrollView>
  );
};

export default AwardedServiceProvider;
