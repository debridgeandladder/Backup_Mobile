import React from "react";
import { Text, View } from "react-native";
import tw from "@/libs/twrnc";
import { LeadRating } from "./LeadRating";
import { usePrimaryColor } from "@/hooks/useThemeStyles";

interface LeadOutcomeSectionProps {
  outcome: "expired" | "lost" | "converted";
  rating?: number;
}

const outcomeMessages = {
  expired: "LEAD EXPIRED",
  lost: "Awarded to another provider",
  converted: "JOB COMPLETED",
};

export const LeadOutcomeSection = ({
  outcome,
  rating,
}: LeadOutcomeSectionProps) => {
  const primary = usePrimaryColor();
  if (outcome === "converted" && rating) {
    return (
      <View
        style={tw`flex-row justify-between items-center bg-${primary}/5 w-full px-4 py-3`}
      >
        <View style={tw`bg-${primary} px-4 py-1.5 rounded-full`}>
          <Text style={tw`text-white text-xs font-medium`}>Converted</Text>
        </View>
        <LeadRating rating={rating} />
      </View>
    );
  }

  const message = outcomeMessages[outcome];

  return (
    <View style={tw`bg-gray-50 w-full px-4 py-3 items-center`}>
      <Text style={tw`text-xs text-center text-gray-500`}>{message}</Text>
    </View>
  );
};
