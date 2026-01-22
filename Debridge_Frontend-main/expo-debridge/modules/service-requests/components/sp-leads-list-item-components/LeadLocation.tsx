import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";
import tw from "@/libs/twrnc";
import { useThemeStr } from "@/store";

interface LeadLocationProps {
  addressString?: string;
  fallbackText?: string;
  size?: "sm" | "md";
}

export const LeadLocation = ({
  addressString,
  fallbackText,
  size = "md",
}: LeadLocationProps) => {
  const theme = useThemeStr();
  const iconSize = size === "sm" ? 13 : 14;
  const textSize = size === "sm" ? "text-2xs" : "text-xs";

  return (
    <View style={tw`flex-row items-center gap-1`}>
      <Ionicons
        name="location-outline"
        size={iconSize}
        color={tw.color(`text-sub-paragraph-${theme}/60`)}
      />
      <Text
        style={tw`${textSize} font-normal text-sub-paragraph-${theme}/60`}
        numberOfLines={1}
      >
        {addressString || fallbackText}
      </Text>
    </View>
  );
};
