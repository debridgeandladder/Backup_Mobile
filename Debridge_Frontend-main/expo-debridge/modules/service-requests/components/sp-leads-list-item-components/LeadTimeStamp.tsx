import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";
import tw from "@/libs/twrnc";
import { useThemeStr } from "@/store";

interface LeadTimeStampProps {
  timestamp: string;
  variant?: "short" | "long";
}

const getTimeAgo = (iso: string, variant: "short" | "long" = "long") => {
  const now = new Date();
  const date = new Date(iso);
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

  if (variant === "short") {
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`;
    return `${Math.floor(diffInMinutes / 1440)}d`;
  }

  if (diffInMinutes < 60) return `${diffInMinutes} mins ago`;
  if (diffInMinutes < 1440) {
    const hours = Math.floor(diffInMinutes / 60);
    return `${hours} hr${hours > 1 ? "s" : ""} ago`;
  }
  const days = Math.floor(diffInMinutes / 1440);
  return `${days} day${days > 1 ? "s" : ""} ago`;
};

export const LeadTimeStamp = ({ timestamp, variant = "long" }: LeadTimeStampProps) => {
  const theme = useThemeStr();
  return (
    <View style={tw`flex-row items-center gap-0.5`}>
      <Ionicons
        name="time-outline"
        size={12}
        color={tw.color(`text-sub-paragraph-${theme}/60`)}
      />
      <Text style={tw`text-xs font-normal text-sub-paragraph-${theme}/60`}>
        {getTimeAgo(timestamp, variant)}
      </Text>
    </View>
  );
};
