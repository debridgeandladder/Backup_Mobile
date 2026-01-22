import tw from '@/libs/twrnc';
import React from 'react';
import { Text } from 'react-native';
import Animated, { FadeInUp, FadeOut } from 'react-native-reanimated';

const InputErrorText = ({ children }: { children?: string }) => {
  if (children) {
    return (
      <Animated.Text
        entering={FadeInUp}
        exiting={FadeOut}
        style={tw`font-normal text-red-500 text-xs mt-[1px]`}
      >
        {children}
      </Animated.Text>
    );
  }
  return <Text style={tw` font-normal text-xs mt-[1px]`}> </Text>;
};

export default InputErrorText; 