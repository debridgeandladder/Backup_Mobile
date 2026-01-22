import React from "react";
import { Text, View } from "react-native";
import tw from "@/libs/twrnc";
import { usePrimaryColor } from "@/hooks/useThemeStyles";

interface LeadStatusChipProps {
  status: "ongoing" | "expired" | "completed" | "awarded";
}

export const LeadStatusChip = ({ status }: LeadStatusChipProps) => {
  const primary = usePrimaryColor();
  const statusConfig = {
    ongoing: {
      label: "Ongoing",
      bg: `bg-${primary}/50`,
      text: "text-white",
    },
    expired: {
      label: "Expired",
      bg: "bg-gray-400",
      text: "text-white",
    },
    completed: {
      label: "Completed",
      bg: `bg-${primary}`,
      text: "text-white",
    },
    awarded: {
      label: "Awarded to another provider",
      bg: "bg-gray-400",
      text: "text-white",
    },
  };

  const config = statusConfig[status];

  return (
    <View style={tw`${config.bg} px-2.5 py-1 rounded-full mt-1`}>
      <Text style={tw`${config.text} text-xs font-medium`}>
        {config.label}
      </Text>
    </View>
  );
};
