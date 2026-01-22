import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import tw from "@/libs/twrnc";
import { useThemeStr } from "@/store";
import { PAGES } from "@/consts/pages";
import { usePrimaryColor } from "@/hooks/useThemeStyles";
import { useSTSByLead } from "@/modules/chat/hooks";

interface LeadProgressBarProps {
  currentStage: "assigned" | "on_site" | "completed";
  leadId: string;
}

export const LeadProgressBar = ({ currentStage, leadId }: LeadProgressBarProps) => {
  const theme = useThemeStr();
  const router = useRouter();
  const { data: stsData } = useSTSByLead(leadId);
  console.log("STS DATA", { stsData });
  const stages = [
    { key: "assigned", label: "Assigned" },
    { key: "on_site", label: "On site" },
    { key: "completed", label: "Completed" }
  ];
  const currentIndex = Math.max(stages.findIndex(stage => stage.key === currentStage), 0.2);
  const primary = usePrimaryColor();

  const handlePress = () => {
    router.push((PAGES.JOB_TRACKING_ID + leadId) as any);
  };

  return (
    <TouchableOpacity style={tw`px-4 py-3 flex-1`} onPress={handlePress}>
      <View style={tw`flex-row items-center relative`}>
        {/* Progress Line */}
        <View style={tw`flex-1 justify-between flex-row h-1 bg-[#FDDD82] rounded-full overflow-hidden`}>
          <View
            style={[tw`bg-${primary} h-full`,
            { width: `${(currentIndex / (stages.length - 1)) * 100}%` }]}
          />
        </View>

        {/* Stage Markers */}
        {stages.map((stage, index) => (
          <View
            key={`marker-${stage.key}`}
            style={[
              tw`absolute bg-black h-[120%] w-[2px]`,
              { left: `${(index / (stages.length - 1)) * 100}%` }
            ]}
          />
        ))}
      </View>

      {/* Stage Labels */}
      <View style={tw`flex-row justify-between mt-2`}>
        {stages.map((stage, index) => (
          <Text
            key={`label-${stage.key}`}
            style={tw`text-xs ${currentIndex >= index ? `text-${primary}-${theme}` : `text-gray-400`} font-medium`}
          >
            {stage.label}
          </Text>
        ))}
      </View>
    </TouchableOpacity>
  );
};
