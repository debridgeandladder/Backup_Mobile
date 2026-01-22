import { Avatar } from "@/components";
import tw from "@/libs/twrnc";
import { usePublicServiceUser } from "@/modules/auth/hooks";
import { useThemeStr } from "@/store";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { createShimmerPlaceHolder } from "expo-shimmer-placeholder";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { LinearGradient } from "react-native-svg";
import { useGetLeadById } from "../hooks";
import { Lead } from "../types";

const Shimmer = createShimmerPlaceHolder(LinearGradient);

interface SPJobCardProps {
  lead: Lead;
}

export const SPJobCard = ({ lead }: SPJobCardProps) => {
  const { data: fullLeadData } = useGetLeadById(lead.id);
  const theme = useThemeStr();
  const router = useRouter();
  const { data: serviceUser } = usePublicServiceUser(lead.service_user_id!, true);

  const location = fullLeadData?.location;
  const addressString = location?.town;

  const handleViewJob = () => {
    router.push(`/sp/view-lead?leadId=${lead.id}`);
  };

  const handleContact = () => {
    // TODO: Implement contact functionality
    router.push(`/sp/view-lead?leadId=${lead.id}`);
  };

  const leadDescription = lead.description?.at(0);



  return (
    <TouchableOpacity onPress={handleViewJob} activeOpacity={0.7}>
      <View
        style={tw`bg-white rounded-3xl border-[0.5px] border-primary-${theme}/80 overflow-hidden shadow-sm mb-3`}
      >
        {/* Header Section with Avatar and Title */}
        <View style={tw`p-4`}>
          <View style={tw`flex-row items-center gap-4`}>
            {/* Larger Avatar on the left */}
            <Avatar
              size="md"
              firstname={serviceUser?.full_name!}
              photoUrl={serviceUser?.profile_image_url!}
            />

            <View style={tw`flex-1`}>
              {/* User Name */}
              <Text
                style={tw`text-base font-semibold text-paragraph-${theme} mb-1`}
              >
                {serviceUser?.full_name || (
                  <Shimmer style={tw`h-3 w-32 rounded-full`} />
                )}
              </Text>

              {/* Lead Title/Description */}
              <Text
                style={tw`text-sm font-medium text-sub-paragraph-${theme} mb-2`}
                numberOfLines={1}
              >
                {leadDescription || (
                  <Shimmer style={tw`h-2 w-40 rounded-full`} />
                )}
              </Text>

              {/* Location */}
              <View style={tw`flex-row items-center gap-1.5`}>
                <Ionicons
                  name="location-outline"
                  size={14}
                  color={tw.color(`text-primary-${theme}`)}
                />
                <Text
                  style={tw`text-xs font-normal text-sub-paragraph-${theme}/70`}
                  numberOfLines={1}
                >
                  {addressString || (
                    <Shimmer style={tw`h-2 w-24 rounded-full`} />
                  )}
                </Text>
              </View>

              {/* Active Badge */}
              <View style={tw`mt-2`}>
                <View
                  style={tw`bg-green-500/10 px-3 py-1 rounded-full self-start flex-row items-center gap-1`}
                >
                  <View style={tw`w-1.5 h-1.5 bg-green-500 rounded-full`} />
                  <Text style={tw`text-xs font-medium text-green-600`}>
                    Active
                  </Text>
                </View>
              </View>
            </View>

            {/* Chevron on the right */}
            <Ionicons
              name="chevron-forward"
              size={24}
              color={tw.color(`text-primary-${theme}`)}
            />
          </View>
        </View>

        {/* Footer Section with Contact Button */}
        <View
          style={tw`px-4 py-3 bg-primary-${theme}/5 flex-row items-center justify-between`}
        >
          <View style={tw`flex-row items-center gap-2`}>
            <Ionicons
              name="time-outline"
              size={14}
              color={tw.color(`text-sub-paragraph-${theme}/60`)}
            />
            <Text style={tw`text-xs font-medium text-sub-paragraph-${theme}/70`} >
              Started 2d ago
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleContact}
            style={tw`bg-primary px-4 py-2 rounded-xl flex-row items-center gap-1`}
            activeOpacity={0.7}
          >
            <Ionicons name="chatbubble-outline" size={16} color="white" />
            <Text style={tw`text-white font-semibold text-sm`}>Contact</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};
