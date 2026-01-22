// DotLineMorph.tsx
import AnimatedLogo from "@/components/debridge-animated-main";
import tw from "@/libs/twrnc";
import React from "react";
import { View } from "react-native";

export default function DotLineMorph() {
  return (
    <View style={tw`bg-primary-dark flex-1 centered`}>
      <AnimatedLogo />
    </View>
  );
}
