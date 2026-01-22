import tw from '@/libs/twrnc';
import React, { useState } from 'react';
import { useController } from 'react-hook-form';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

interface TagsInputProps {
  name: string;
  label?: string;
  control: any;
  placeholder?: string;
}

const TagsInput = ({ name, label, control, placeholder = 'Add and press enter' }: TagsInputProps) => {
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({ control, name });
  const [input, setInput] = useState('');

  const tags = Array.isArray(value) ? value : [];

  const addTag = () => {
    const tag = input.trim();
    if (tag && !tags.includes(tag)) {
      onChange([...tags, tag]);
      setInput('');
    }
  };

  const removeTag = (tag: string) => {
    onChange(tags.filter((t: string) => t !== tag));
  };

  return (
    <View style={tw``}>
      {label && <Text style={tw`mb-2 text-base text-dark`}>{label}</Text>}
      <View style={tw`flex-row flex-wrap mb-2`}>{tags.map((tag: string) => (
        <TouchableOpacity
          key={tag}
          style={tw`bg-primary/10 px-2 py-1 rounded-full mr-2 mb-2 flex-row items-center`}
          onPress={() => removeTag(tag)}
        >
          <Text style={tw`text-primary mr-1`}>{tag}</Text>
          <Text style={tw`text-primary`}>×</Text>
        </TouchableOpacity>
      ))}</View>
      <TextInput
        style={tw`rounded-xl border-2 border-white px-4 py-[18px] bg-white/10 text-base text-dark`}
        placeholder={placeholder}
        value={input}
        onChangeText={setInput}
        onSubmitEditing={addTag}
        blurOnSubmit={false}
        returnKeyType="done"
      />
      {error ? (
        <Text style={tw`text-red-500 text-xs mt-1`}>{error.message}</Text>
      ) : (
        <Text style={tw`text-red-500 text-xs mt-1`}>&nbsp;</Text>
      )}
    </View>
  );
};

export default TagsInput; 