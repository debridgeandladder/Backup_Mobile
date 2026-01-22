import tw from '@/libs/twrnc';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { usePrimaryColor, useHeadingColor } from '@/hooks/useThemeStyles';

interface FieldProps {
  name: string;
  value: string;
  bold?: boolean;
  nameStyle?: any;
  valueStyle?: any;
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
}

const Field: React.FC<FieldProps> = ({
  name,
  value,
  bold = false,
  nameStyle,
  valueStyle,
  icon,
  iconColor,
}) => {
  const primary = usePrimaryColor();
  const heading = useHeadingColor();
  const textStyle=`text-xs text-${heading}-light/80`
  const finalIconColor = tw.color(iconColor || `${primary}`)
  return (
    <View style={tw`flex-row justify-between items-center py-2`}>
      <Text 
        style={[
          tw`${textStyle}`,
          bold ? tw`font-semibold` : tw`font-medium`,
          nameStyle,
        ]}
      >
        {name}
      </Text>
      <View style={tw`flex-row items-center gap-1`}>
        {icon && (
          <Ionicons 
            name={icon} 
            size={14} 
            color={finalIconColor} 
          />
        )}
        <Text 
          style={[
            tw` ${textStyle} text-right`,
            bold ? tw`font-semibold` : tw`font-medium`,
            valueStyle,
          ]}
        >
          {value}
        </Text>
      </View>
    </View>
  );
};

export default Field;
