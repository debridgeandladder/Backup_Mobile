import React from "react";
import { View } from "react-native";
import tw from "@/libs/twrnc";
import { useThemeStr } from "@/store";
import { usePrimaryColor } from "@/hooks/useThemeStyles";

interface NewBadgeProps {
  createdAt: string;
}

export const NewBadge = ({ createdAt }: NewBadgeProps) => {
  const theme = useThemeStr();
  const isNew = new Date(createdAt).getTime() > new Date().getTime() - 24 * 60 * 60 * 1000;
  const primary = usePrimaryColor();

  if (!isNew) return null;

  return <View style={tw`w-1 h-1 rounded-full bg-${primary}-${theme}`} />;
};
