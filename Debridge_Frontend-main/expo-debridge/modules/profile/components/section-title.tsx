import tw from "@/libs/twrnc";
import React from "react";
import { Text, View } from "react-native";

const SectionTitle = ({ title }: { title: string }) => (
  <View style={tw`items-`}>
    <Text style={tw`text-base font-semibold rounded-xl bg-page-light max-w-max text-paragraph-light pt-6 pb-2 ml-2`}>
      {title}
    </Text>
  </View>
);

export default SectionTitle;
