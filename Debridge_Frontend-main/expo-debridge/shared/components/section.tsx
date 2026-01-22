import tw from '@/libs/twrnc';
import { useThemeStr, useThemeStrs } from '@/store/theme-store';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { Style } from 'twrnc';

interface SectionProps {
  title: string;
  onAction?: () => void;
  style?: ViewStyle;
  card?: boolean;
  children: React.ReactNode;
  titleStyle?: Style;
}

export const Section = ({ titleStyle, card, title, onAction, style, children }: SectionProps) => {
  const { theme2 } = useThemeStrs()
  return (
    <View style={[tw`mb-6 `, style]}>
      <View style={tw`flex-row items-center justify-between mb-3`}>
        <Text style={[tw`text-xl font-semibold text-heading-${theme2}`, titleStyle]}>{title}</Text>
        {onAction && (
          <TouchableOpacity onPress={onAction} style={tw`p-2`}>
            <MaterialIcons name="arrow-forward" size={24} color={tw.color(`heading-${theme2}`)} />
          </TouchableOpacity>
        )}
      </View>
      {children}
    </View>
  );
};

export default Section; 
