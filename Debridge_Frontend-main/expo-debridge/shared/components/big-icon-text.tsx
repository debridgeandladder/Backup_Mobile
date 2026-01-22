import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store/theme-store';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View, ViewStyle } from 'react-native';
import { Style } from 'twrnc';

export interface BigIconTextProps {
  icon: keyof typeof Ionicons.glyphMap | React.ReactNode;
  text: string;
  iconSize?: number;
  iconColor?: string;
  textStyle?: Style;
  containerStyle?: ViewStyle;
}

export default function BigIconText({
  icon,
  text,
  iconSize = 64,
  iconColor,
  textStyle,
  containerStyle,
}: BigIconTextProps): React.ReactElement {
  const theme = useThemeStr();
  const defaultIconColor = iconColor || tw.color(`paragraph-${theme}/40`);

  return (
    <View style={[tw`centered py-12`, containerStyle]}>
      {typeof icon === 'string' ? (
        <Ionicons
          name={icon as keyof typeof Ionicons.glyphMap}
          size={iconSize}
          color={defaultIconColor}
        />
      ) : (
        icon
      )}
      <Text
        style={[
          tw`text-paragraph-${theme} text-center mt-4 px-4`,
           textStyle,
        ]}
      >
        {text}
      </Text>
    </View>
  );
}
