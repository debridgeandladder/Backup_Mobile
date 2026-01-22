import { usePrimaryColor } from "@/hooks/useThemeStyles";
import tw from "@/libs/twrnc";
import { useThemeStrs } from "@/store/theme-store";
import React, { useEffect } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Style } from "twrnc";

type Option = { value: React.Key; display: React.ReactNode; active?: boolean };

type ChipsProps = {
  onSelect: (val: React.Key) => void;
  options: Option[];
  active: React.Key;
  style?: Style;
  chipStyle?: Style;
  activeChipStyle?: Style;
  textStyle?: Style;
  activeTextStyle?: Style;
};

const Chips = ({
  options,
  active,
  onSelect,
  style,
  chipStyle,
  activeChipStyle,
  textStyle,
  activeTextStyle,
}: ChipsProps) => {
  const { theme } = useThemeStrs();
  const primary = usePrimaryColor();
  return (
    <View style={tw`centered flex-row`}>
      <View
        style={tw`overflow-hidden flex-row rounded-full bg-soft-${theme}/20 gap-0.5`}
      >
        {options.map((opt, idx) => {
          const isActive = opt.active || opt.value === active;
          return (
            <TouchableOpacity
              key={opt.value}
              onPress={() => onSelect(opt.value)}
              style={[
                tw.style(
                  `${isActive ? "bg-" + primary : "bg-card"}-${theme}`,
                  ` centered py-2 flex-1`,
                  idx === 0 && "rounded-l-full",
                  idx === options.length - 1 && "rounded-r-full"
                ),
                chipStyle,
                isActive && activeChipStyle,
              ]}
            >
              <Text
                style={[
                  tw`font-medium text-sm`,
                  isActive ? tw`text-white` : tw`text-paragraph-${theme}`,
                  textStyle,
                  isActive && activeTextStyle,
                ]}
              >
                {opt.display}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default Chips;
