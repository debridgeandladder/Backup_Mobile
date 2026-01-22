import { useHeadingColor, usePrimaryColor } from '@/hooks';
import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store';
import { usePromptOverlayStore } from '@/store/prompt-overlay-store';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface LeadCompetitorsBadgeProps {
  matchedCount: number;
  totalProviders?: number;
  hideLabel?: boolean;
  label?: string;
}

export const LeadCompetitorsBadge = ({
  matchedCount,
  totalProviders = 3,
  hideLabel = false,
  label = 'Competitors'
}: LeadCompetitorsBadgeProps) => {
  const theme = useThemeStr();
  const showPrompt = usePromptOverlayStore(s => s.show);

  const heading = useHeadingColor();
  const primary = usePrimaryColor();
  const handleInfoPress = () => {
    showPrompt(
      'Competitors',
      <View style={tw`items-center`}>
        <View style={tw`flex-row items-center justify-center mb-3`}>
          <Ionicons name='people-outline' color={tw.color(`${primary}-${theme}`)} size={24} />
          <Text style={tw`text-${heading}-${theme} text-lg font-bold ml-1`}>
            {matchedCount} out of {totalProviders} interested Providers
          </Text>
        </View>
        <Text style={tw`text-paragraph-${theme} text-center text-sm`}>
          <Text style={tw`font-semibold text-${heading}-${theme}`}>BridgeX</Text> only allows up to {totalProviders} providers to access a lead. (read more)
        </Text>
      </View>,
      [{ text: 'Got it' }],
      'info'
    );
  };

  return (
    <TouchableOpacity
      onPress={handleInfoPress}
      style={[tw`flex-row items-center`, !hideLabel && tw`ml-2`]}
    >
      <View>
        {!hideLabel && (
          <View style={tw`flex-row items-center`}>
            <Text style={tw`text-2xs font-medium text-sub-paragraph-light pb-0.5`}>{label}</Text>
            <Ionicons name="information-circle-outline" size={12} color={tw.color(`sub-paragraph-${theme}`)} />
          </View>
        )}
        <View style={tw`flex-row centered`}>
          <Ionicons name='people-outline' color={tw.color(`paragaraph-${theme}`)} style={tw`mr-1`} size={20} />
          <View style={tw`bg-white mb-0 border centered border-paragraph-${theme} rounded-lg rounded-tl-xl pl-1.5 pr-5 z-20 rounded-br-[90px]`}>
            <Text style={tw`text-paragraph-${theme} text-xs font-normal`}>{matchedCount}</Text>
          </View>
          {totalProviders !== undefined && (
            <View style={tw`-ml-5 bg-soft-${theme}/50 rounded-lg rounded-br-xl pr-1.5 pl-5.5 border border-soft-${theme} centered z-10 rounded-tl-[90px]`}>
              <Text style={tw`text-paragraph-${theme}/70 text-xs font-medium`}>{totalProviders}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};
