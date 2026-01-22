import { useDynamcicColors } from '@/hooks/useThemeStyles';
import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store/theme-store';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  FadeInDown,
  FadeOutUp,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

export interface ListHeaderProps {
  title: string;
  description?: string;
}

export default function ListHeader({
  title,
  description,
}: ListHeaderProps): React.ReactElement {
  const theme = useThemeStr();
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const expandedHeight = useAnimatedStyle(() => {
    return {
      opacity: withTiming(isExpanded ? 1 : 0),
      maxHeight: withTiming(isExpanded ? 200 : 0),
    };
  });

  const { primary } = useDynamcicColors();

  return (
    <View>
      <TouchableOpacity
        onPress={() => setIsExpanded((exp) => !exp)}
        style={tw`flex-row justify-between items-center`}
      >
        <Text style={tw`text-${primary}-${theme} font-semibold text-base px-1`}>
          {title}
        </Text>
        {description && (
          <Ionicons
            name={isExpanded ? 'chevron-up' : 'information-circle-outline'}
            size={24}
            color={tw.color(`${primary}-${theme}`)}
          />
        )}
      </TouchableOpacity>
      {description && (
        <Animated.View
          style={[tw`overflow-hidden mt-2`, expandedHeight]}
          entering={FadeInDown}
          exiting={FadeOutUp}
        >
          <Text style={tw`text-paragraph-${theme} text-sm px-1`}>
            {description}
          </Text>
        </Animated.View>
      )}
    </View>
  );
}
