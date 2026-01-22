import React, { ReactNode } from "react";
import { TouchableOpacity, View } from "react-native";
import tw from "@/libs/twrnc";
import { useThemeStr } from "@/store";
import { usePrimaryColor } from "@/hooks/useThemeStyles";

interface LeadCardContainerProps {
  children: ReactNode;
  onPress?: () => void;
  variant?: "marketplace" | "purchased" | "active" | "old";
}

export const LeadCardContainer = ({
  children,
  onPress,
  variant = "marketplace",
}: LeadCardContainerProps) => {
  const theme = useThemeStr();
  const primary = usePrimaryColor();
  const borderStyles = {
    marketplace: `border-${primary}-${theme}/70`,
    purchased: `border-${primary}-${theme}/80`,
    active: `border-${primary}-${theme}/70`,
    old: `border-${primary}-${theme}/50`,
  };

  const Component = onPress ? TouchableOpacity : View;

  return (
    <Component
      style={tw`bg-white rounded-2xl border-[0.5px] ${borderStyles[variant]} overflow-hidden shadow-sm py-4 pb-0`}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      {children}
    </Component>
  );
};