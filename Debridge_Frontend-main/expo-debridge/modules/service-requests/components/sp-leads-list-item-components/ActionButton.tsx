import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import tw from "@/libs/twrnc";
import { useThemeStr } from "@/store";
import { usePrimaryColor } from "@/hooks/useThemeStyles";

interface ActionButtonProps {
  label: string;
  icon: string;
  iconType?: "ionicons" | "material";
  onPress: () => void;
  variant?: "primary" | "secondary";
}

export const ActionButton = ({
  label,
  icon,
  iconType = "material",
  onPress,
  variant = "primary",
}: ActionButtonProps) => {
  const theme = useThemeStr();
  const IconComponent = iconType === "ionicons" ? Ionicons : MaterialIcons;
  const iconSize = iconType === "material" ? 28 : 20;
  const primary = usePrimaryColor();

  return (
    <TouchableOpacity
      style={tw`border-${primary}-${theme} rounded-l`}
      onPress={onPress}
    >
      <View style={tw`flex-row bg-${primary} px-4 py-2 centered rounded-xl`}>
        <Text style={tw`text-white font-medium text-sm mr-1`}>{label}</Text>
        <IconComponent name={icon as any} size={iconSize} color={tw.color("white")} />
      </View>
    </TouchableOpacity>
  );
};
