import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store/theme-store';
import React from 'react';
import { Text, View } from 'react-native';
import Button from './button';

export type ProgressButtonProps = {
  text: string | React.ReactNode;
  current: number;
  total: number;
  onPress?: () => void;
  loading?: boolean;
  pill?: boolean;
  type?: 'normal' | 'primary' | 'ghost' | 'dark';
  style?: any;
  textStyle?: any;
};

export default function ProgressButton({
  text,
  current,
  total,
  onPress,
  loading,
  pill,
  type = 'normal',
  style,
  textStyle,
}: ProgressButtonProps) {
  const theme = useThemeStr();

  const composedLabel =(textColor:string,bgColor?:string)=> (
    <View style={tw`centered flex-row`}>
      {typeof text === 'string' ? (
        <Text style={tw`text-base font-semibold ${textColor}`}>{text}</Text>
      ) : (
        text
      )}
      <View style={tw`px-3 rounded-full ${textColor.replace('text','bg')} ml-2`}>
        <Text style={tw`text-base py-0.5 font-semibold ${bgColor?.replace('bg','text')||''}`}>
          {current}/{total}
        </Text>
      </View>
    </View>
  );

  return (
    <Button
      text={composedLabel}
      onPress={onPress}
      loading={loading}
      pill={pill}
      type={type}
      style={style}
      textStyle={textStyle}
    />
  );
} 