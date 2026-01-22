import tw from '@/libs/twrnc';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from 'react-native-reanimated';
import Chips from './chip';
import { useDynamcicColors } from '@/hooks/useThemeStyles';

export interface TabNavigationProps {
  chipsOptions: {
    value: string;
    display: string;
  }[];
  activeTab: string;
  onChipSelect: (val: React.Key) => void;
  scrollY?: SharedValue<number>;
}

export default function TabNavigation({
  chipsOptions,
  activeTab,
  onChipSelect,
  scrollY,
}: TabNavigationProps): React.ReactElement {
  const tabBarAnimScale = useDerivedValue(
    () => (scrollY ? interpolate(scrollY.value, [65, 70], [0, 1], 'clamp') : 0),
    [scrollY]
  );

  const animatedTopTabsStyle = useAnimatedStyle(() => {
    return {
      top: withTiming(44 - tabBarAnimScale.value * 64),
    };
  }, [scrollY]);

  const { primary, heading } = useDynamcicColors()
  return (
    <Animated.View
      style={[
        tw`container px-10 pt-2 (pt-6) absolute top-0 z-10 mb-5`,
        //animatedTopTabsStyle,
      ]}
    >
      <Chips
        style={tw`container pb-2 z-20`}
        options={chipsOptions}
        active={activeTab}
        chipStyle={tw`bg-transparent border-[0.4px] border-${primary} py-1.5 px-0.5 rounded-sm`}
        textStyle={tw`text-sm`}
        activeChipStyle={tw`bg-${primary}`}
        activeTextStyle={tw`text-white`}
        onSelect={onChipSelect}
      />
      <LinearGradient
        colors={[tw.color('page-light')!, '#ffffff00']}
        start={{ x: 0, y: 0.8 }}
        end={{ x: 0, y: 1.0 }}
        style={[
          tw`absolute top-0 left-0 w-[120%] h-[50px] -z-10`,
          { pointerEvents: 'none' },
        ]}
      />
    </Animated.View>
  );
}
