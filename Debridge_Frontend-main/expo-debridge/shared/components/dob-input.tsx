import { useInputErrorAnimation } from '@/hooks/useInputErrorAnimation';
import tw from '@/libs/twrnc';
import { BottomSheetView } from '@gorhom/bottom-sheet';
import DateTimePicker from '@react-native-community/datetimepicker';
import { default as React, useState } from 'react';
import { useController } from 'react-hook-form';
import { Platform, Text, TouchableOpacity, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Button from './button';
import CustomBottomSheetModal from './custom-bottom-sheet-modal';
import InputErrorText from './input-error-text';
import Label from './label';

interface DobInputProps {
  name: string;
  label?: string;
  control: any;
}

export const DobInput = ({ name, label, control }: DobInputProps) => {
  const { field: { value, onChange }, fieldState: { error } } = useController({ control, name });
  const [show, setShow] = useState(false);
  const [focused, setFocused] = useState(false);

  const displayValue = value ? new Date(value).toLocaleDateString() : '';

  const { translateStyles, localError, animatedBorderStyle,animatedTextStyle, } = useInputErrorAnimation({
    error: error?.message,
    value: displayValue,
    focused,
  });


  return (
    <View style={tw``}>
      {label && <Label text={label} />}
      <Animated.View style={[tw`relative`, translateStyles]}>
        <Animated.View
          style={[
            tw.style(
              'rounded-xl border border-white px-4 py-[18px] bg-white/10',
            ),
            animatedBorderStyle
          ]}
        >
          <TouchableOpacity
            onPress={() => {
              setShow(true);
              setFocused(true);
            }}
            onBlur={() => setFocused(false)}
          >
            <Text style={tw`text-base text-white`}>{displayValue || 'Select Date of Birth'}</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
      {show && (
        <CustomBottomSheetModal
          visible={show}
          onClose={() => {
            setShow(false);
            setFocused(false);
          }}
          snapPoints={undefined}
          heading="Select Date of Birth"
        >
          <BottomSheetView>
          <DateTimePicker
            value={value ? new Date(value) : new Date(2000, 0, 1)}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(_, selectedDate) => {
              if (selectedDate) onChange(selectedDate.toISOString());
            }}
            maximumDate={new Date()}
            textColor={"#000"}
          />
        <Button
          text="Accept"
          style={tw`mt-6`}
          pill
          type="primary"
          onPress={() => {
            setShow(false);
            setFocused(false);
          }}
        />
</BottomSheetView>
        </CustomBottomSheetModal>
      )}
      <InputErrorText children={localError} />
    </View>
  );
};

export default DobInput; 