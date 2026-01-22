import InputErrorText from '@/components/input-error-text';
import { useInputErrorAnimation } from '@/hooks/useInputErrorAnimation';
import { showToast } from '@/libs';
import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store/theme-store';
import React, { useEffect, useRef, useState } from 'react';
import { Control, useController } from 'react-hook-form';
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated from 'react-native-reanimated';

interface OtpInputProps {
  length: number;
  onComplete: (code: string) => void;
  resendText?: string;
  onResend?: () => Promise<boolean | void>;
  timer?: number;
  control: Control<any>;
  name: string;
  resendLoading?: boolean;
}
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const OtpInput = ({
  length,
  onComplete,
  resendText,
  resendLoading,
  onResend,
  timer,
  control,
  name
}: OtpInputProps) => {

  const inputRefs = useRef<TextInput[]>([]);
  const [focused, setFocused] = useState(false);
  // Timer state/countdown logic
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  useEffect(() => {
    if (!timer || secondsLeft <= 0) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft]);

  const {
    field: { value = '', onChange, onBlur },
    fieldState: { error },
  } = useController({
    control,
    name,
    rules: {
      required: 'Please enter the code',
      validate: (val: string) => val.length === length || `Code must be ${length} digits`,
    },
    defaultValue: '',
  });

  const codeArr = value.split(''). //separate value
    concat(Array(length).fill('')).//concat all witht '' to ensure str  
    slice(0, length);              //slice into an array of proof

  const { translateStyles, animatedStyle, setError, localError, animatedBorderStyle } = useInputErrorAnimation({ error: error?.message, value, focused });

  const handleChange = (text: string, index: number) => {
    if (text.length > 1) {
      // If user pasted multiple digits, spread them into the fields
      [...text].forEach((char, i) => {
        if (i + index < length) {
          handleChange(char, index + i);
        }
      });
      return;
    }
    if (!/^[0-9]?$/.test(text)) return; // Only allow single digit
    const newCodeArr = [...codeArr];
    newCodeArr[index] = text;
    const newCode = newCodeArr.join('').slice(0, length);
    onChange(newCode);

    // Move to next input if available
    if (text && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Check if code is complete
    if (newCode.length === length && newCodeArr.every(digit => digit)) {
      onComplete(newCode);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace')
      if (!codeArr[index] && index > 0) {
        inputRefs.current[index - 1]?.focus()
      } else {
        const newCodeArr = [...codeArr];
        newCodeArr[index] = '';
        const newCode = newCodeArr.join('');
        onChange(newCode);
      }
  };

  const handleResend = async () => {
    if (secondsLeft > 0) return showToast({
      type: 'error',
      text2: 'Please wait before resending the code.',
    })
    const success = await onResend?.();
    if (timer && success) setSecondsLeft(timer);
  }
  const theme = useThemeStr()

  return (
    <View style={tw`gap-4`}>
      <Animated.View style={[tw`h-[] flex-row w-full justify-center gap-1`, translateStyles]}>
        {Array(length).fill(0).map((_, index) => (
          <AnimatedTextInput
            key={index}
            ref={ref => {
              //@ts-ignore
              if (ref) inputRefs.current[index] = ref;
            }}
            style={[
              tw`flex-1 flex-shrink py-3.5 bg-transparent text-center text-2xl font-medium text-paragraph-${theme} rounded-xl border`,
              animatedBorderStyle
            ]}

            keyboardType="number-pad"
            value={codeArr[index]}
            onChangeText={text => handleChange(text, index)}
            onKeyPress={e => handleKeyPress(e, index)}
            onFocus={() => {
              setFocused(true);
              inputRefs.current[index]?.setNativeProps({ selection: { start: 0, end: 1 } });
              setError(undefined);
            }}
            onBlur={() => {
              setFocused(false);
              onBlur();
            }}
          />
        ))}
      </Animated.View>
      <InputErrorText>{localError}</InputErrorText>
      {resendLoading ? (
        <ActivityIndicator size="small" color={tw.color('sub-paragraph-' + theme)} />
      ) :
        (resendText || timer) && (
          <View style={tw`flex-row centered w-full gap-2`}>
            {resendText && (
              <TouchableOpacity onPress={handleResend} style={tw`flex-row centered`}>
                <Text style={tw`text-center text-paragraph-${theme}${secondsLeft > 0 ? '/50' : ''} text-sm+ font-semibold`}>{resendText}</Text>
                {secondsLeft > 0 && (
                  <Text style={tw`ml-1 text-sub-paragraph-${theme}/50 text-sm+`}>
                    ({`${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`})
                  </Text>
                )}
              </TouchableOpacity>
            )}

          </View>
        )}
    </View>
  );
};
