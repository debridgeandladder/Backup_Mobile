import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store/theme-store';
import { FontAwesome } from '@expo/vector-icons';
import React, { ReactNode } from 'react';
import { Control, Controller } from 'react-hook-form';
import { Pressable, Text, View } from 'react-native';

interface CheckboxProps {
  label: string | ReactNode;
  name: string;
  control: Control<any>;
  rules?: object;
  light?: boolean;
}

export const Checkbox = ({
  label,
  name,
  control,
  rules,
  light = true,
}: CheckboxProps) => {
  const theme = useThemeStr()
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value } }) => (
        <Pressable
          onPress={() => onChange(!value)}
          style={tw`flex-row items-center`}
        >
          <View
            style={tw.style(
              'h-5 w-5 rounded-full centered',
              `border-paragraph-${theme} border-2`
            )}
          >
            {value && (
              <FontAwesome name='check-circle' size={16} color={tw.color(`paragraph-${theme}`)} />
            )}
          </View>
          {typeof label === 'string' ?
            <Text children={label} style={tw`text-paragraph-${theme} text-sm+ ml-1 font-medium mb-0`} />
            :
            <View>{label}</View>
          }
        </Pressable>
      )}
    />
  );
}; 
