import React, { ReactNode } from "react";
import { View } from "react-native";
import tw from "@/libs/twrnc";
import { usePrimaryColor } from "@/hooks/useThemeStyles";

interface LeadFooterProps {
  children: ReactNode;
}

export const LeadFooter = ({ children }: LeadFooterProps) => {
  const primary = usePrimaryColor();
  return (
    <View style={tw`flex-row justify-between mt-4 items-center bg-${primary}/5 w-full p-2`}>
      {children}
    </View>
  );
};