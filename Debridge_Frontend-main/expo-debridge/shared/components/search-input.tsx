import { PAGES } from "@/consts/pages";
import { useDynamcicColors } from "@/hooks/useThemeStyles";
import tw from "@/libs/twrnc";
import { useThemeStrs } from "@/store/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";

interface SearchInputProps {
  placeholder?: string;
  onSearch: (query: string) => void;
}

export const SearchInput = ({
  placeholder = "Search leads...",
  onSearch,
}: SearchInputProps) => {
  const { theme2, theme } = useThemeStrs();
  const { heading, primary } = useDynamcicColors();

  const [value, setValue] = useState("");

  const handleSubmit = () => {
    onSearch(value);
  };

  const handleBlur = () => {
    onSearch(value);
  };

  return (
    <View
      //glassEffectStyle="clear"
      style={tw`rounded-[22px] flex-1 overflow-hidden border-${primary}-${theme} border-[0.5px] `}
    >
      <View
        style={tw`flex-row items-center  bg-page-${theme}  px-4 py-3 `}
      >
        <TouchableOpacity onPress={() => router.replace(PAGES.HOME)}>
          <Ionicons color={tw.color(primary)} size={24} name='chevron-back' />
        </TouchableOpacity>

        <TextInput
          autoFocus
          style={tw`ml-3 text-base font-normal text-paragraph-${theme} flex-1`}
          placeholder={placeholder}
          placeholderTextColor={tw.color(`paragraph-${theme}/50`)}
          value={value}
          onChangeText={setValue}
          onSubmitEditing={handleSubmit}
          onBlur={handleBlur}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Ionicons
          name="search"
          size={20}
          color={tw.color(`sub-paragraph-${theme}/50`)}
        />
      </View>
    </View>
  );
};

export default SearchInput;
