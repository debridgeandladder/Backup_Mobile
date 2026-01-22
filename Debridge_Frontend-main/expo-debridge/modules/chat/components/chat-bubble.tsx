import tw from '@/libs/twrnc';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { Image } from 'expo-image';
import React, { useState } from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeInLeft, FadeInRight, ZoomInLeft, ZoomInRight } from 'react-native-reanimated';
import { Message } from '../types';
import { useThemeStrs } from '@/store/theme-store';
import { useDynamcicColors } from '@/hooks/useThemeStyles';

interface ChatBubbleProps {
  message: Message;
  isCurrentUser: boolean;
  groupWithPrev?: boolean;
  groupWithNext?: boolean;
  index: number;
  isAwarded?: boolean;
}

export const ChatBubble = ({ message, isCurrentUser, groupWithPrev, groupWithNext, index }: ChatBubbleProps) => {
  const { theme } = useThemeStrs();
  const { primary } = useDynamcicColors();

  const delay = Math.pow(index, 0.75) * 50; // Exponential-ish: increases with index
  const [showImageModal, setShowImageModal] = useState(false);

  let content = message.content;
  let isImage = false;
  let imageUrl = '';

  try {
    const parsed = JSON.parse(message.content);
    if (parsed.filetype === 'IMAGE' && parsed.url) {
      isImage = true;
      imageUrl = parsed.url;
      content = parsed.caption;
    }
  } catch (e) {
    // Not JSON, treat as text
  }

  // System message rendering
  if (message.senderId === 'system') {
    return (
      <Animated.View entering={FadeIn.delay(delay)} style={tw`items-center justify-center py-2`}>
        <Text style={tw`text-sm text-paragraph-${theme}/70 text-center`}>
          {message.content}
        </Text>
        <Text style={tw`text-xs text-paragraph-${theme}/50 mt-1`}>
          {format(new Date(message.timestamp), 'MMM dd, yyyy hh:mm a')}
        </Text>
      </Animated.View>
    );
  }

  // Regular message rendering
  return (
    <Animated.View
      entering={isCurrentUser ? FadeInRight.delay(delay) : FadeInLeft.delay(delay)}
      style={tw`mb-0.5 ${isCurrentUser ? 'items-end' : 'items-start'}`}
    >
      <View style={[tw`max-w-[80%] ${isCurrentUser ? `bg-${primary}` : `bg-card-${theme}`} rounded-3xl p-3 px-4 `,
      tw.style(
        groupWithNext && `rounded-b${isCurrentUser ? 'r' : 'l'}-lg`,
        groupWithPrev && `rounded-t${isCurrentUser ? 'r' : 'l'}-lg `,
        !groupWithNext && `pb-5`
      )]}>
        {isImage ? (
          <TouchableOpacity onPress={() => setShowImageModal(true)}>
            <Image
              source={{ uri: imageUrl }}
              style={tw`w-48 h-48 rounded-lg`}
              contentFit="cover"
              transition={200}
            />
            {content && <Text style={tw`text-base ${isCurrentUser ? 'text-white pt-2' : `text-paragraph-${theme}`}`}>
              {content}
            </Text>}
          </TouchableOpacity>
        ) : (
          <Text style={tw`text-base ${isCurrentUser ? 'text-white' : `text-paragraph-${theme}`}`}>
            {content}
          </Text>
        )}

        {!(groupWithNext) && (
          <View style={tw` flex-row absolute bottom-1 ${isCurrentUser ? 'right' : 'left'}-2 items-center justify-end gap-0.5`}>
            <Text style={tw`text-3xs ${isCurrentUser ? 'text-white/70' : `text-paragraph-${theme}/70`} mt-1`}>
              {format(new Date(message.timestamp), 'hh:mm a')}
            </Text>
            {message.status === 'sending' && (
              <MaterialIcons name="schedule" size={10} color={tw.color(isCurrentUser ? 'text-white/70' : `text-paragraph-${theme}/70`)} />
            )}
            {message.status === 'sent' && (
              <MaterialIcons name="check-circle" size={10} color={tw.color(isCurrentUser ? 'text-white/70' : `text-paragraph-${theme}/70`)} />
            )}
            {message.status === 'failed' && (
              <Ionicons name="alert-circle" size={10} color={tw.color('error-light')} />
            )}
          </View>
        )}
      </View>

      {/* Image Modal */}
      <Modal
        visible={showImageModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowImageModal(false)}
      >
        <View style={tw`flex-1 bg-black`}>
          <TouchableOpacity
            style={tw`absolute top-20 right-4 z-20 bg-black/70 rounded-full p-3`}
            onPress={() => setShowImageModal(false)}
          >
            <MaterialIcons name="close" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity
            style={tw`flex-1 items-center justify-center`}
            onPress={() => setShowImageModal(false)}
          >
            <Image
              source={{ uri: imageUrl }}
              style={tw`w-full h-full`}
              contentFit="contain"
              transition={200}
            />
          </TouchableOpacity>
        </View>
      </Modal>
    </Animated.View>
  );
};
