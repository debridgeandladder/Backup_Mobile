import tw from "@/libs/twrnc";
import React from "react";
import { Switch, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SectionDataItem } from "../types";
import { useDynamcicColors, usePrimaryColor } from "@/hooks/useThemeStyles";

const SettingsItem = ({ item, index, section }: { item: SectionDataItem; index: number; section: { data: SectionDataItem[] } }) => {
  const { primary, heading } = useDynamcicColors()
  return (
    <TouchableOpacity
      onPress={item.onPress}
      style={tw.style(
        "px-4 bg-card-light/4 gap-5 py-3 flex-row justify-between items-center ",
        index === 0 && "rounded-t-2xl",
        index === (section.data.length - 1) && "rounded-b-2xl"
      )}
    >
      <Text
        style={tw`text-[15px] text-paragraph-light ${item.type === "danger" ? "text-red-600 font-semibold" : ""
          }`}
      >
        {item.label}
      </Text>


      {item.type === "boolean" ? (
        <Switch
          value={Boolean(item.value)}
          onValueChange={item.onPress}
          style={tw`w-14 h-6`}
          trackColor={{ true: tw.color(primary)!, false: tw.color(`${heading}/20`)! }}
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color={tw.color('paragraph-light')} />
      )}
    </TouchableOpacity>
  );
}
export default SettingsItem;
