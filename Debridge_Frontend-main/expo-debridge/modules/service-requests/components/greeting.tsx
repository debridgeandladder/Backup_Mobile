import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import React from 'react';
import { View } from 'react-native';
import Animated, { FadeInLeft, ZoomInRotate } from 'react-native-reanimated';

interface GreetingProps {
  name?: string;
}

export const Greeting = ({ name = 'User' }: GreetingProps) => {
  const { theme2 } = useThemeStrs();

  return (
    <View style={tw`flex-row items-centered`}>
      <Animated.Text 
        entering={ZoomInRotate.duration(1000)} 
        style={tw`text-5xl font-bold-2`}
      >
        👋
      </Animated.Text>
      <Animated.Text
        entering={FadeInLeft.delay(1000)}
        numberOfLines={1}
        style={tw`ml-2 text-3xl mt-2 font-bold-2 text-heading-${theme2}`}
      >
        Welcome, {(name?.split?.(' ')[0]) || 'User'}!
      </Animated.Text>
    </View>
  );
};
