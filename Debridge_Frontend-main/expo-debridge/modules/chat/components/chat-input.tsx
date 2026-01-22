import { useDynamcicColors } from '@/hooks/useThemeStyles';
import tw from '@/libs/twrnc';
import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useThemeStrs } from '@/store/theme-store';
import ImageUploadSheet from '@/components/image-upload-sheet';
import { ms } from 'zod/v4/locales';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  placeholder?: string;
}

export const ChatInput = ({ onSendMessage, placeholder = "Type a message..." }: ChatInputProps) => {
  const [message, setMessage] = useState('');
  const [uploadVisible, setUploadVisible] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<{ url: string; caption?: string } | null>(null);
  const { theme } = useThemeStrs();
  const { primary } = useDynamcicColors();

  const handleSendMessage = () => {
    if (uploadedImage?.url) {
      handleSendImage();
      return;
    }
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleImageUploaded = (result: any) => {
    console.log('handleImageUploaded', result)
    setUploadedImage({ url: result.secure_url });
  };

  const handleSendImage = () => {
    if (uploadedImage) {
      const imageMessage = JSON.stringify({
        filetype: "IMAGE",

        url: uploadedImage.url,
        caption: message.trim(),
      });
      onSendMessage(imageMessage);
      setUploadedImage(null);
    }
  };

  return (
    <Animated.View entering={FadeInDown.delay(500)} style={tw`bg-page-${theme}`}>
      <View style={tw`p-2 bg-${primary} items-center justify-center rounded-t-3xl border-t border-gray-200`}>
        <View style={tw`flex-row bg-white/90 rounded-2xl p-[4px] border-white border-[1px]`}>

          {uploadedImage?.url ? (
            <Image
              source={{ uri: uploadedImage.url }}
              style={tw`w-10 h-10 rounded-lg bg-black/20`}
              contentFit="cover"
            />
          ) : (
            <TouchableOpacity
              onPress={() => setUploadVisible(true)}
              style={tw`ml-[4px] rounded-[15px] items-center justify-center `}
            >
              <MaterialIcons name="image" size={28} color={tw.color(`${primary}`)} />
            </TouchableOpacity>
          )}
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder={placeholder}
            style={tw`flex-1 px-4 max-h-[200px] py-3 mr-3`}
            autoFocus
            multiline
            onSubmitEditing={handleSendMessage}
          //enterKeyHint="send"
          />
          <TouchableOpacity
            onPress={handleSendMessage}
            style={tw`w-10 h-10 bg-${primary} mt-[1px] mr-[1px] rounded-[15px] items-center justify-center`}
          >
            <MaterialIcons name="send" size={20} color={tw.color("white")} />
          </TouchableOpacity>
        </View>
      </View>
      <ImageUploadSheet
        visible={uploadVisible}
        onClose={() => setUploadVisible(false)}
        onUploaded={handleImageUploaded}
      />
    </Animated.View>
  );
};
