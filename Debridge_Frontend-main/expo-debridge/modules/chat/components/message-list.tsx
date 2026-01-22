import tw from "@/libs/twrnc";
import { useUserStore } from "@/store";
import React, { useEffect, useRef, useState } from "react";
import { FlatList, RefreshControl, Text, TouchableOpacity, View } from "react-native";
import { Message } from "../types";
import { ChatBubble } from "./chat-bubble";
import { STSMessage } from "./sts-message";
import { LinearGradient } from "expo-linear-gradient";
import { useThemeStrs } from "@/store/theme-store";
import { useDynamcicColors } from "@/hooks/useThemeStyles";
import { useSTSByChatRoom } from "../hooks/sts-hooks";
import { format } from "date-fns";
import { useGetLeadById } from "@/modules/service-requests/hooks";

const ChatInformationMessage = ({ message }: { message: Message }) => {
  const { primary } = useDynamcicColors();
  const timestamp = format(new Date(message.timestamp), 'MMM dd, yyyy HH:mm');
  return (
    <View style={tw`items-center justify-center py-4`}>
      <Text style={tw`text-sub-paragraph text-center font-normal text-xm`}>{timestamp}</Text>
      <Text style={tw`text-${primary} font-normal text-sm text-center mt-2`}>{message.content}</Text>
    </View>
  );
};



interface MessageListProps {
  messages: Message[];
  leadId: string;
  chatRoomId: string;
  isOtherUserTyping?: boolean;
  onLoadMore?: () => void;
  isAwarded?: boolean;
}

export const MessageList = ({ messages, leadId, chatRoomId, isOtherUserTyping, onLoadMore, isAwarded }: MessageListProps) => {
  const { theme } = useThemeStrs();
  const { primary } = useDynamcicColors();
  const currentUserId = useUserStore((state) => state.profile?.id);
  const flatListRef = useRef<FlatList>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { data: stsData } = useSTSByChatRoom(chatRoomId);

  const { data: leadData } = useGetLeadById(leadId);
  if (isOtherUserTyping) {
    messages = [...messages, { id: 'typing', senderId: 'other', status: 'typing' }];
  }

  if (leadData?.awarded_provider_id)//Only show STS message if lead is awarded
    messages = [...messages, { id: 'last' }];

  console.log("MESSAGES LIST", messages);

  // Auto-scroll to bottom when new messages arrive and user is already at bottom
  useEffect(() => {
    if (isAtBottom && messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages, isAtBottom]);

  const renderMessage = ({ item, index }: { item: Message, index: number }) => {
    if (item.id === 'last') {
      return <STSMessage leadId={leadId} stsData={stsData} />
    }
    if (item.id === 'typing') {
      return (
        <View style={tw`mb-0.5 items-start`}>
          <View style={tw`max-w-[80%] rounded-3xl p-3 px-4 bg-card-${theme}`}>
            <Text style={tw`text-base text-paragraph-${theme}`}>...</Text>
          </View>
        </View>
      );
    }
    if (item.senderId === 'system') {
      return <ChatInformationMessage message={item} />;
    }
    if (item.status === 'sending') {
      return (
        <View style={tw`mb-0.5 items-end`}>
          <View style={tw`max-w-[80%] rounded-3xl p-3 px-4 bg-${primary}`}>
            <Text style={tw`text-base text-white`}>...</Text>
          </View>
        </View>
      );
    }

    //messages
    let groupWithPrev = false;
    let groupWithNext = false;

    if (messages.length > index + 1 && index !== messages.length - 1)
      groupWithNext = Boolean(item?.userId === messages[index + 1]?.userId);
    if (messages.length > index - 1 && index !== 0)
      groupWithPrev = Boolean(item?.userId === messages[index - 1]?.userId);

    console.log("GROUPS", { groupWithPrev, groupWithNext });
    return (
      <ChatBubble
        message={item}
        isCurrentUser={item.senderId === currentUserId}
        groupWithNext={groupWithNext}
        groupWithPrev={groupWithPrev}
        index={index}
        isAwarded={isAwarded}
      />
    );
  }

  const handleScroll = (event: any) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const distanceFromBottom =
      contentSize.height - layoutMeasurement.height - contentOffset.y;

    // Show button if user scrolled up and is more than 100 points from bottom
    const atBottom = distanceFromBottom < 150;
    setIsAtBottom(atBottom);
    setShowScrollButton(!atBottom);
  };

  const scrollToBottom = () => {
    flatListRef.current?.scrollToEnd({ animated: true });
    setShowScrollButton(false);
    setIsAtBottom(true);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await onLoadMore?.();
    setRefreshing(false);
  };

  return (
    <View style={tw`flex-1 `}>
      <LinearGradient
        colors={[

          tw.color(`${primary}/20`)!,
          tw.color(`${primary}/0`)!,
        ]}
        start={[0, 0]}
        end={[0, 0.4]}
        style={[tw`absolute top-0 left-0 w-[200%] z-20 h-[100px]`, {
          pointerEvents: 'none',
        }]}
      />
      {/*
      <LinearGradient
        colors={['#00000000', tw.color('black/70')!]}
        start={[0, 0]}
        end={[0, 1]}
        style={[tw`absolute bottom-[-40px] left-0 w-[200%] z-10 h-[200px]`,
        {
          pointerEvents: 'none',
        },
        ]}
      />
      */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item?.local_id || item.id}
        contentContainerStyle={tw`p-6 pb-4`} // Reduced bottom padding
        renderItem={renderMessage}
        style={tw`flex-grow bg-page-light`}
        onScroll={handleScroll}
        scrollEventThrottle={10}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[tw.color(`${primary}`) || '#000']}
            tintColor={tw.color(`${primary}`) || '#000'}
          />
        }
      />
      {/* Scroll to Bottom Button */}
      {showScrollButton && (
        <TouchableOpacity
          onPress={scrollToBottom}
          style={tw`absolute bottom-6 right-6 bg-page-light rounded-full w-12 h-12 justify-center items-center shadow-lg`}
        >
          <Text style={tw`text-primary text-lg font-bold`}>↓</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
