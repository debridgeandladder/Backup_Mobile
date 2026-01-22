import { Chips } from '@/components';
import tw from '@/libs/twrnc';
import { useLocalSearchParams, useRouter, useSegments } from 'expo-router';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import { usePrimaryColor, useHeadingColor } from "@/hooks/useThemeStyles";

const options = [
  {
    value: 0,
    display: 'Sign Up',
  },
  {
    value: 1,
    display: 'Log In',
  },
];

export const AuthPageChip = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const mode = params.mode as 'login' | 'signup' | undefined;
  const primary = usePrimaryColor();
  const heading = useHeadingColor();

  const seggs = useSegments();

  useEffect(() => {
    console.log("MODE", params)
  }, [params])
  // Create query params preserving existing ones
  const createUrl = (newMode: 'login' | 'signup') => {
    const queryParams = new URLSearchParams();

    // Forward any existing query params except mode
    Object.entries(params).forEach(([key, value]) => {
      if (key !== 'mode' && value) {
        queryParams.set(key, String(value));
      }
    });
    const href = `/auth/${newMode}?${queryParams.toString()}`;
    console.log(href)
    return href
  };

 

  return (
    <View style={tw`mx-10`}>
      <Chips
        active={mode === 'login' ? options[1].value : options[0].value}
        onSelect={val => router.replace(val as any)}
        options={options}
      />

    </View>
  );
}; 
