import { useInputErrorAnimation } from '@/hooks/useInputErrorAnimation';
import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store/theme-store';
import { Ionicons } from '@expo/vector-icons';
import { default as React, useRef, useState } from 'react';
import { useController } from 'react-hook-form';
import {
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View
} from 'react-native';
import Animated from 'react-native-reanimated';
import { Style } from 'twrnc';
import InputErrorText from './input-error-text';
import Label from './label';

interface InputProps extends Omit<TextInputProps, 'onChangeText' | 'value'> {
  name: string;
  label?: string;
  secureTextEntry?: boolean;
  control: any,
  style?: Style,
}
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);
const AnimatedIonIcons = Animated.createAnimatedComponent(Ionicons);

export const TextInputField = ({
  name,
  label,
  secureTextEntry = false,
  control,
  style,
  ...props
}: InputProps) => {

  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(!secureTextEntry);

  const inputRef = useRef<TextInput>(null);
  const {
    field: { value, onChange, onBlur },
    fieldState: { error: fieldError },
  } = useController({ control, name });
  const { translateStyles, animatedBorderStyle, animatedTextStyle, setError, localError } = useInputErrorAnimation({
    error: fieldError?.message,
    value,
    focused,
  });

  const theme = useThemeStr()
  return (
    <View style={tw``}>
      {label && <Label text={label} />}
      <Animated.View style={[tw` relative justify-between`, translateStyles]} >
        <AnimatedTextInput
          ref={inputRef}
          value={value}

          onFocus={() => {
            setError(undefined);
            setFocused(true);
          }}
          onBlur={() => {
            setFocused(false);
            onBlur();
          }}
          onChangeText={(text) => {
            onChange(text.trimStart());
            setError(undefined);
          }}

          placeholderTextColor={tw.color(`paragraph-${theme}/60`)}
          secureTextEntry={!showPassword && secureTextEntry}
          style={[tw.style(`font-normal border-paragraph-${theme}/60 text-base rounded-xl border px-4 py-[18px]`), animatedTextStyle, animatedBorderStyle, style]}
          {...props}
        />
        {secureTextEntry && (
          <TouchableOpacity
            style={tw`absolute right-0 px-4 h-full centered `}
            onPress={() => setShowPassword(!showPassword)}
          >
            <AnimatedIonIcons
              name={showPassword ? 'eye-off' : 'eye'}
              size={20}
              color={tw.color(`border-paragraph-${theme}/60`)}
            />
          </TouchableOpacity>)}
      </Animated.View>
      <InputErrorText>{localError}</InputErrorText>
    </View>
  );
};

export default TextInputField
