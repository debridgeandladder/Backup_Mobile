import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store/theme-store';
import React from 'react';
import { View, ViewProps } from 'react-native';
import { Style } from 'twrnc';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  style?: Style;
}

const Card = ({ children, style, ...props }: CardProps) => {
  const theme = useThemeStr();

  return (
    <View
      style={[
        tw`rounded-xl p-2 bg-card-${theme}`,
        style
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

export default Card; 
