import { useInputErrorAnimation } from '@/hooks/useInputErrorAnimation';
import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import React, { useMemo, useState } from 'react';
import { useController } from 'react-hook-form';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Button from './button';
import CustomBottomSheetModal from './custom-bottom-sheet-modal';
import InputErrorText from './input-error-text';
import Label from './label';


interface OptionObject {
  value: string;
  label?: string;
  display?: string;
  [key: string]: any;
}

type Option = string | OptionObject;

type SelectInputProps = {
  name: string;
  label?: string;
  control: any;
  options: Option[];
  placeholder?: string;
  multiselect?: boolean | number;
  minSelectCount?: number;
  renderItem?: (item: OptionObject, selected: boolean) => React.ReactNode;
  search?: boolean;
  onChange?: (value: string | string[]) => void;
};

const getOptionValue = (option: Option) => typeof option === 'string' ? option : option.value;
const getOptionLabel = (option: Option) => typeof option === 'string' ? option : (option.label || option.display || option.value);

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)
const SelectInput = ({
  name,
  label,
  control,
  options,
  placeholder = 'Select...',
  multiselect = false,
  minSelectCount = 0,
  renderItem,
  search = false,
  onChange: onChangeProp,
}: SelectInputProps) => {
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({ control, name, });
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const focused = modalVisible
  const isMulti = typeof multiselect === 'number' ? multiselect > 1 : !!multiselect;
  const multiLimit = typeof multiselect === 'number' ? multiselect : undefined;

  const { translateStyles, animatedBorderStyle, animatedTextStyle, animatedBackgroundStyle, setError, localError } = useInputErrorAnimation({
    error: error?.message,
    value: value instanceof Array ? value.length > 0 : value,
    focused,
    colors: { textColor: { normal: tw.color('primary') } }
  });


  const selected = useMemo(() => isMulti ? (Array.isArray(value) ? value : []) : value, [value, isMulti]);

  const filteredOptions = useMemo(() => {
    if (!search || !searchText) return options;
    return options.filter(opt => getOptionLabel(opt).toLowerCase().includes(searchText.toLowerCase()));
  }, [options, search, searchText]);

  const handleSelect = (option: Option) => {
    const val = getOptionValue(option);
    if (isMulti) {
      let arr = Array.isArray(selected) ? [...selected] : [];
      const idx = arr.indexOf(val);
      if (idx > -1) {
        arr.splice(idx, 1);
      } else if (!multiLimit || arr.length < multiLimit) {
        arr.push(val);
      }
      onChange(arr);
      onChangeProp?.(arr);
    } else {
      onChange(val);
      onChangeProp?.(val);
      setModalVisible(false);
    }
  };

  const doneDisabled = isMulti && minSelectCount && Array.isArray(selected) && selected.length < minSelectCount;
  const { theme, theme2 } = useThemeStrs()

  return (
    <View style={tw``}>
      {label && <Label text={label} light style={tw``} />}
      <AnimatedTouchableOpacity
        style={[tw`rounded-xl border border-paragraph-${theme}/60  px-4 py-[18px] `, translateStyles, animatedBorderStyle]}
        onPress={() => {
          setModalVisible(true);
          setError(undefined);
        }}
      //activeOpacity={0.8}
      >
        <Animated.Text style={[tw`text-base font-normal text-primary`, animatedTextStyle]} numberOfLines={1}> {
          isMulti
            ? (Array.isArray(selected) && selected.length > 0 ? selected.join(' , ') : placeholder)
            : (getOptionLabel(options.find(opt => getOptionValue(opt) === value) ?? placeholder))
        }</Animated.Text>
      </AnimatedTouchableOpacity>
      <CustomBottomSheetModal
        visible={modalVisible}
        onClose={() => { setModalVisible(false); }}
        preventSwipeClose={false}
        heading={label}
        snapPoints={['40%','80%']}
      >
        <BottomSheetFlatList
          data={filteredOptions}
          keyExtractor={item => getOptionValue(item)}
          ListHeaderComponent={() => (
            <>
              {search && (
                <TextInput
                  style={tw`border border-paragraph-${theme}/60  rounded-2xl p-4 mb-2`}
                  placeholder="Search..."
                  value={searchText}
                  onChangeText={setSearchText}
                />)}

              {isMulti && Array.isArray(selected) && selected.length > 0 && (
                <View style={tw`flex-row flex-wrap mb-2`}>{selected.map((val: string) => (
                  <TouchableOpacity
                    key={val}
                    style={tw`bg-primary/5 border border-primary-${theme}/50 px-2 py-1 rounded-full mr-2 mb-2`}
                    onPress={() => handleSelect(val)}
                  >
                    <Text style={tw`text-primary font-normal`}>{getOptionLabel(options.find(opt => getOptionValue(opt) === val) ?? val)} ×</Text>
                  </TouchableOpacity>
                ))}</View>
              )}
            </>)}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={tw`py-3 px-2 ${(index !== (filteredOptions.length - 1)) ? 'border-b' : ''} border-black/10 flex-row items-center`}
              onPress={() => handleSelect(item)}
              disabled={!!(isMulti && multiLimit && Array.isArray(selected) && selected.includes(getOptionValue(item)) && selected.length >= multiLimit)}
            >
              {renderItem
                ? renderItem(typeof item === 'string' ? { value: item } : item, isMulti ? Array.isArray(selected) && selected.includes(getOptionValue(item)) : value === getOptionValue(item))
                : <Text style={tw`font-normal text-base text-paragraph-${theme2} flex-1`}>{getOptionLabel(item)}</Text>}
              {isMulti
                ? (Array.isArray(selected) && selected.includes(getOptionValue(item)) && <Text style={tw`ml-2 text-primary font-normal`}>✓</Text>)
                : (value === getOptionValue(item) && <Text style={tw`font-normal ml-2 text-primary`}>✓</Text>)}
            </TouchableOpacity>
          )}
          ListFooterComponent={() => (
            isMulti && (
              <Button
                text="Done"
                pill
                style={tw`w-full mt-5`}
                type='dark'
                onPress={() => {
                  if (!doneDisabled) return;
                  setModalVisible(false);
                }}
              />
            )
          )}
        />
      </CustomBottomSheetModal>
      <InputErrorText>{localError}</InputErrorText>
    </View>
  );
};

export default SelectInput; 
