import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";
import tw from "@/libs/twrnc";
import { useThemeStr } from "@/store";
import { usePrimaryColor } from "@/hooks/useThemeStyles";

interface LeadRatingProps {
  rating: number;
}

export const LeadRating = ({ rating }: LeadRatingProps) => {
  const theme = useThemeStr();
  const primary = usePrimaryColor();
  return (
    <View style={tw`flex-row items-center gap-1`}>
      <Text style={tw`text-sm font-semibold text-paragraph-${theme}`}>
        {rating.toFixed(1)}
      </Text>
      <Ionicons name="star" size={20} color={tw.color(`${primary}-${theme}`)} />
    </View>
  );
};