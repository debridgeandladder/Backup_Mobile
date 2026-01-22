import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store/theme-store';
import { useEffect, useState } from 'react';
import { Vibration } from 'react-native';
import { interpolateColor, useAnimatedStyle, useDerivedValue, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';

type ColorStates = {
  normal?: string;
  focused?: string;
  withValue?: string;
  error?: string;
};

type ColorsProp = {
  bgColor?: ColorStates;
  textColor?: ColorStates;
  borderColor?: ColorStates;
};

export function useInputErrorAnimation({
  error,
  value,
  focused,
  colors,
}: {
  error: string | undefined;
  value: any;
  focused: boolean;
  colors?: ColorsProp;
}) {
  const [localError, setError] = useState<string | undefined>(error);
  const shake = useSharedValue(0);
  const colorProgress = useSharedValue(0); // 0 = normal, 1 = focus, 2 = value, 3 = error
  const theme = useThemeStr();
  colors = {
    bgColor: {
      normal: tw.color(`paragraph-${theme}/0`),// '#ffffff88',
      focused: tw.color(`paragraph-${theme}/0`),// '#ffffff88',
      withValue: tw.color(`transparent`),// '#ffffff88',
      error: tw.color(`transparent`),// '#ffffff88', tw.color(`error-${theme}/10`),// '#ffffff88',
    },

    borderColor: {
      normal: tw.color(`paragraph-${theme}/50`),// '#ffffff88',
      focused: tw.color(`paragraph-${theme}/50`),// '#ffffff88',
      withValue: tw.color(`paragraph-${theme}/50`),// '#ffffff88',
      error: tw.color(`error-${theme}/50`),// '#ffffff88',
    },

    textColor: {
      normal: tw.color(`sub-paragraph-${theme}`),
      error: tw.color(`error-${theme}`),
      focused: tw.color(`sub-paragraph-${theme}`),
      withValue: tw.color(`paragraph-${theme}`),
    },
  }

  useEffect(() => {
    setError(error);
    if (error) {
      const i = setTimeout(() => setError(undefined), 2000);
      return () => clearTimeout(i);
    }
  }, [error]);

  useEffect(() => {
    if (!localError) return
    Vibration.vibrate(80);
    shake.value = withSequence(
      withTiming(-10, { duration: 50 }),
      withSpring(0, { damping: 10, stiffness: 2000 })
    );
  }, [localError]);

  useEffect(() => {
    if (localError) {
      colorProgress.value = withTiming(3, { duration: 200 });
    } else if (value) {
      colorProgress.value = withTiming(2, { duration: 200 });
    } else if (focused) {
      colorProgress.value = withTiming(1, { duration: 200 });
    } else {
      colorProgress.value = withTiming(0, { duration: 200 });
    }
  }, [localError, focused, value]);

  const translateStyles = useAnimatedStyle(() => ({
    transform: [{ translateX: shake.value }],
  }));

  // Derived values for backgroundColor and textColor
  const bgColors = colors?.bgColor || {};
  const textColors = colors?.textColor || {};

  const derivedBackgroundColor = useDerivedValue(() =>
    interpolateColor(
      colorProgress.value,
      [0, 1, 2, 3],
      [
        bgColors.normal || '#ffffff88',
        bgColors.focused || '#ffffff88',
        bgColors.withValue || '#ffffff22',
        bgColors.error || '#ff191933',
      ]
    )
  );

  const derivedTextColor = useDerivedValue(() =>
    interpolateColor(
      colorProgress.value,
      [0, 1, 2, 3],
      [
        textColors.normal || '#ff0',
        textColors.focused || '#fff',
        textColors.withValue || '#fff',
        textColors.error || '#f00',
      ]
    )
  );

  // Animated styles for backgroundColor and textColor separately
  const animatedBackgroundStyle = useAnimatedStyle(() => ({
    backgroundColor: derivedBackgroundColor.value,
  }));

  const animatedTextStyle = useAnimatedStyle(() => ({
    color: derivedTextColor.value,
  }));

  const animatedBorderStyle = useAnimatedStyle(() => ({
    borderColor: derivedTextColor.value,
  }));

  // Backward compatibility: animatedStyle sets both
  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: derivedBackgroundColor.value,
    color: derivedTextColor.value,
    borderColor: derivedTextColor.value,
  }));

  return { translateStyles, animatedStyle, setError, localError, animatedBorderStyle, animatedTextStyle, animatedBackgroundStyle, colorProgress };
}
