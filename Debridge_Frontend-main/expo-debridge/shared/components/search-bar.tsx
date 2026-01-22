import { useDynamcicColors } from "@/hooks/useThemeStyles";
import tw from "@/libs/twrnc";
import { useThemeStrs } from "@/store/theme-store";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text,View, TouchableOpacity } from "react-native";

interface SearchBarProps {
  placeholder?: string;
  onPress: () => void;
}

export const SearchBar = ({
  placeholder = "What Services are you looking for?",
  onPress,
}: SearchBarProps) => {
  const { theme2, theme } = useThemeStrs();
  const { heading, primary } = useDynamcicColors()

  return (
    <View
      //glassEffectStyle="clear"
      style={tw`rounded-[22px] overflow-hidden border-${primary}-${theme} border-[0.5px] `}
    >
      <TouchableOpacity
        style={tw`flex-row items-center bg-page-${theme} px-4 py-3 `}
        onPress={onPress}
      >
        <Ionicons
          name="search"
          size={24}
          color={tw.color(`${primary}-${theme}`)}
        />
        <Text
          numberOfLines={1}
          style={tw`ml-3 text-base font-normal text-paragraph-${theme}/50 flex-1`}
        >
          {placeholder}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;
