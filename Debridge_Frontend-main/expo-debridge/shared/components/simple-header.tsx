import tw from "@/libs/twrnc";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { PAGES } from "@/consts/pages";

interface SimpleHeaderProps {
  heading?: string;
  showBackText?: boolean;        // Default: true
  backButtonText?: string;        // Default: "Back"
  onBackPress?: () => void;       // Custom handler
  hideBackButton?: boolean;       // Hide back button
  rightComponent?: React.ReactNode; // Optional right content
}

export const SimpleHeader: React.FC<SimpleHeaderProps> = ({
  heading = '',
  showBackText = true,
  backButtonText = 'Back',
  onBackPress,
  hideBackButton = false,
  rightComponent
}) => {
  const [pressed, setPressed] = useState(false);

  const triggerBack = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      if (!router.canGoBack()) router.replace(PAGES.HOME);
      router.back();
    }
  };

  const handlePressIn = () => setPressed(true);
  const handlePressOut = () => setPressed(false);

  return (
    <View style={tw`w-full items-center justify-between flex-row mb-2`}>
      {!hideBackButton && (
        <TouchableOpacity
          onPress={triggerBack}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={tw`flex-row items-center justify-center bg-white/10 border border-white/20 rounded-full px-3 py-2 min-w-[80px] min-h-[40px] ${pressed ? 'opacity-70' : ''}`}
        >
          <Ionicons name='chevron-back' size={24} color={tw.color('white')} />
          {showBackText && (
            <Text style={tw`text-white font-medium text-base ml-1`}>{backButtonText}</Text>
          )}
        </TouchableOpacity>
      )}
      {hideBackButton && <View style={tw`w-10 h-10`} />}
      <Text style={tw`flex-1 text-xl text-white font-bold text-center`} numberOfLines={1} ellipsizeMode="tail">
        {heading || 'Heading'}
      </Text>
      {rightComponent || <View style={tw`w-10 h-10`} />}
    </View>
  );
};
