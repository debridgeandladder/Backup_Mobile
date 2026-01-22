import React from "react";
import { Text, View } from "react-native";
import tw from "@/libs/twrnc";
import { Avatar } from "@/components";
import { LeadTimeStamp } from "./LeadTimeStamp";
import { NewBadge } from "./NewBadge";
import { LeadLocation } from "./LeadLocation";
import { useThemeStr } from "@/store";

interface LeadCardHeaderProps {
  timestamp: string;
  createdAt: string;
  showUserInfo?: boolean;
  userName?: string;
  avatarUrl?: string;
  addressString?: string;
  variant?: "compact" | "full";
  hideTimestamp?: boolean;
  distance?: string;
}

export const LeadCardHeader = ({
  timestamp,
  createdAt,
  showUserInfo = false,
  userName,
  avatarUrl,
  addressString,
  variant = "compact",
  hideTimestamp = false,
  distance,
}: LeadCardHeaderProps) => {
  const theme = useThemeStr();

  if (variant === "full" && showUserInfo) {
    return (
      <View style={tw`px-3 pb-3`}>
        <View style={tw`flex-row items-center gap-3`}>
          <Avatar size="sm" firstname={userName || ""} photoUrl={avatarUrl} />
          <View style={tw`flex-1`}>
            <Text style={tw`text-xs font-medium text-sub-paragraph-${theme} mb-0.5`}>
              {userName}
            </Text>
            <LeadLocation addressString={addressString} size="sm" />
          </View>
          {!hideTimestamp && <LeadTimeStamp timestamp={timestamp} variant="short" />}
        </View>
      </View>
    );
  }


  return (
    <View style={tw`px-4 flex-row justify-between items-center mb-1`}>
      <Text style={tw` text-xs font-normal text-sub-paragraph-${theme}/60`} numberOfLines={1}>
        {distance} away
      </Text>
      <View style={tw`flex-row items-center gap-1`}>
        <NewBadge createdAt={createdAt} />
        {!hideTimestamp && <LeadTimeStamp timestamp={timestamp} />}
      </View>
    </View>
  );
};
