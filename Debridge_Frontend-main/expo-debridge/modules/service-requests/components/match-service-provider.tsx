import { Avatar } from "@/components";
import { useProviderDashboardStats } from "@/hooks/useDashboardStats";
import tw from "@/libs/twrnc";
import { usePublicProviderQuery } from "@/modules/profile/hooks/usePublicProvider";
import { useProviderServiceTags } from "@/modules/profile/hooks/useServiceTags";
import { formatPriceCompact } from "@/utils";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Animated, { SlideInLeft, } from "react-native-reanimated";

interface MatchServiceProviderProps {
  // Provider Info
  // Actions
  onPress?: () => void;
  isSelected?: boolean;

  // Styling
  style?: any;
  onViewProfile?: () => void;
  provider_id: string;
  priceQuote?: number;
}

const MatchedServiceProvider: React.FC<MatchServiceProviderProps> = ({
  onPress,
  provider_id,
  isSelected = false,
  style,
  onViewProfile,
  priceQuote,
}) => {
  const providerProfile = usePublicProviderQuery(provider_id);
  const providerStag = useProviderServiceTags(provider_id);
  const fullName = providerProfile.data?.user.full_name;
  const photoUrl = providerProfile.data?.user.profile_image_url;
  const { jobsCompleted, avgResponseTime } = useProviderDashboardStats('all', provider_id);


  const profession = (Number(providerStag.data?.length) > 0)
    ? providerStag.data
    : [{ id: "1", name: "Plumber" }];
  const rating = (5 * Number(providerProfile.data?.rating_percentage) / 100).toFixed(1);
  const onlineStatus = providerProfile.data?.is_online ? "Online" : "Offline";


  if (!providerProfile.data || !profession) return <View />;

  return (

    <TouchableOpacity
      onPress={onPress}
      // onPressIn={() => setIsPressed(true)}
      //onPressOut={() => setIsPressed(false)}
      style={[
        tw`flex-row gap-2 rounded-2xl items-center border-primary --shadow-md p-4`,
        isSelected && tw`border-2`,
        style,
        //animatedStyle,
      ]}
    >
      <View style={tw`gap-2 items-center`}>
        <Avatar firstname={fullName || ""} photoUrl={photoUrl} size="xl" />
      </View>

      <View style={tw`flex-1`}>
        <TouchableOpacity onPress={onViewProfile}>
          <View style={tw`flex-row items-center gap-4`}>
            <Text style={tw`font-medium text-sm text-paragraph-light`}>
              {fullName}
            </Text>
            <View style={tw`flex-row centered gap-0.25`}>
              <Ionicons name="star" size={14} color={tw.color("primary")} />
              <Animated.Text style={tw`font-normal text-sm text-primary`}>
                {rating}
              </Animated.Text>
            </View>

            <View style={tw`flex-row gap-2 my-0.25 `}>
              {profession?.map((sTag) => (
                <Text
                  style={tw`font-normal bg-soft-light rounded-full py-0.5 px-1 text-xs text-paragraph-light/90`}
                  key={sTag.id}
                >
                  {sTag.name}
                </Text>
              ))}
            </View>
          </View>
        </TouchableOpacity>


        <View style={tw`flex-row `}>
          <View style={tw`flex-col `}>
            <Text style={tw`font-medium text-xs text-sub-paragraph-light/80`}>
              Completed{" "}
              <Text style={tw`font-semibold text-xs text-primary`}>
                {jobsCompleted}
              </Text>{" "}
              jobs
            </Text>
            <View style={tw`flex-row items-center gap-1`}>
              {onlineStatus === "Online" && (
                <View style={tw`rounded-full bg-primary p-1 w-1 h-1`} />
              )}
               <Text
                 style={tw`font-medium ${onlineStatus === "Online"
                   ? "text-primary"
                   : "text-sub-paragraph-light/50"
                   } text-xs `}
               >
                 Price: {
                   priceQuote ? (
                     <Animated.Text
                       entering={SlideInLeft.delay(1000)}
                       style={tw`text-primary`}>
                       {formatPriceCompact(Number(priceQuote))}
                     </Animated.Text>
                   ) : 'Not provided'
                 }
              </Text>
            </View>
          </View>
        </View>
      </View>

      <TouchableOpacity onPress={onViewProfile} style={tw`centered`}>
        <Ionicons
          name={isSelected ? "checkmark-circle" : "chevron-forward"}
          size={24}
          color={tw.color("primary")}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default MatchedServiceProvider;
