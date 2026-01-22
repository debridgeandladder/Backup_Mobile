import React from "react";
import { Text } from "react-native";
import tw from "@/libs/twrnc";
import { useThemeStr } from "@/store";

interface LeadTitleProps {
  title: string;
  numberOfLines?: number;
  size?: "sm" | "md" | "lg";
}

export const LeadTitle = ({
  title,
  numberOfLines = 10,
  size = "md",
}: LeadTitleProps) => {
  const theme = useThemeStr();
  const sizeStyles = {
    sm: "text-sm font-semibold",
    md: "text-base font-bold",
    lg: "text-lg font-bold",
  };

  return (
    <Text
      style={tw`${sizeStyles[size]} text-paragraph-${theme} px-4 mb-1`}
      numberOfLines={numberOfLines}
    >
      {title}
    </Text>
  );
};
