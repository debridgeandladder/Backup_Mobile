import tw from '@/libs/twrnc';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

// Mock chat data
const mockChats = [
  {
    id: '1',
    providerName: 'John Doe',
    lastMessage: 'I can help you with the plumbing issue',
    timestamp: '2hrs ago',
    unreadCount: 2,
    avatar: 'https://via.placeholder.com/50'
  },
  {
    id: '2',
    providerName: 'Mike Smith',
    lastMessage: 'What time works best for you?',
    timestamp: '1 day ago',
    unreadCount: 0,
    avatar: 'https://via.placeholder.com/50'
  },
  {
    id: '3',
    providerName: 'Sarah Johnson',
    lastMessage: 'I\'ll be there in 30 minutes',
    timestamp: '2 days ago',
    unreadCount: 1,
    avatar: 'https://via.placeholder.com/50'
  }
];

export default function ChatScreen() {
  const router = useRouter();

  const handleChatPress = (chat: any) => {
    router.push(`/su/chat/${chat.id}`);
  };

  const renderChatItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() => handleChatPress(item)}
      style={tw`flex-row items-center p-4 bg-white border-b border-gray-100`}
    >
      <View style={tw`w-12 h-12 bg-primary/10 rounded-full items-center justify-center mr-4`}>
        <Text style={tw`text-lg font-bold text-primary`}>
          {item.providerName.charAt(0)}
        </Text>
      </View>
      <View style={tw`flex-1`}>
        <View style={tw`flex-row items-center justify-between mb-1`}>
          <Text style={tw`text-base font-medium text-dark`}>{item.providerName}</Text>
          <Text style={tw`text-xs text-gray-500`}>{item.timestamp}</Text>
        </View>
        <View style={tw`flex-row items-center justify-between`}>
          <Text style={tw`text-sm text-gray-600 flex-1`} numberOfLines={1}>
            {item.lastMessage}
          </Text>
          {item.unreadCount > 0 && (
            <View style={tw`bg-primary rounded-full w-5 h-5 items-center justify-center ml-2`}>
              <Text style={tw`text-xs text-white font-bold`}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      {/* Header */}
      <View style={tw`p-6 bg-primary`}>
        <Text style={tw`text-2xl font-bold text-white`}>Chat</Text>
      </View>

      {/* Chat List */}
      <FlatList
        data={mockChats}
        keyExtractor={(item) => item.id}
        renderItem={renderChatItem}
        ListEmptyComponent={
          <View style={tw`items-center py-8`}>
            <Text style={tw`text-gray-500`}>No chats yet</Text>
          </View>
        }
      />
    </View>
  );
} 