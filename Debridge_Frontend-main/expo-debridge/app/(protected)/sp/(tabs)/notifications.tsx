import tw from '@/libs/twrnc';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Mock notifications data
const mockNotifications = [
  {
    id: '1',
    sender: 'John Doe',
    timeAgo: '58 mins ago',
    message: 'New lead available in your area'
  },
  {
    id: '2',
    sender: 'Mike Smith',
    timeAgo: '2 hrs ago',
    message: 'Lead has been updated'
  },
  {
    id: '3',
    sender: 'Sarah Johnson',
    timeAgo: '1 day ago',
    message: 'Service request completed'
  },
  {
    id: '4',
    sender: 'David Wilson',
    timeAgo: '3 days ago',
    message: 'New service category added'
  }
];

export default function SPNotificationsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleNotificationPress = (notification: any) => {
    router.push('/sp/notifications');
  };

  const renderNotificationItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={tw`bg-white p-4 border-b border-gray-100`}
      onPress={() => handleNotificationPress(item)}
    >
      <View style={tw`flex-row items-center`}>
        {/* Indicator dot */}
        <View style={tw`w-1 h-1 bg-primary rounded-full mr-3`} />

        {/* Content */}
        <View style={tw`flex-1`}>
          <View style={tw`flex-row justify-between items-center`}>
            <Text style={tw`text-base font-semibold text-gray-800`}>{item.sender}</Text>
            <Text style={tw`text-sm text-gray-500`}>{item.timeAgo}</Text>
          </View>
          <Text style={tw`text-sm text-gray-600 mt-1`}>{item.message}</Text>
        </View>

        {/* Chevron right icon */}
        <MaterialIcons name="chevron-right" size={24} color="#666" />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      {/* Header */}
      <View style={tw`p-6 bg-primary`}>
        <Text style={tw`text-2xl font-bold text-white`}>Notifications</Text>
      </View>


      {/* Notifications List */}
      <FlatList
        data={mockNotifications}
        keyExtractor={(item) => item.id}
        renderItem={renderNotificationItem}
        ListEmptyComponent={
          <View style={tw`items-center py-8`}>
            <Text style={tw`text-gray-500`}>No notifications found</Text>
          </View>
        }
      />
    </View>
  );
}
