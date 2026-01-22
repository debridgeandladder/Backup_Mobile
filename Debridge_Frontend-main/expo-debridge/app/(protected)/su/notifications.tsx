import tw from '@/libs/twrnc';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

// Mock notifications data
const mockNotifications = [
  {
    id: '1',
    title: 'New Service Provider Available',
    message: 'John Doe is now available for plumbing services in your area',
    timestamp: '2hrs ago',
    read: false,
    type: 'provider'
  },
  {
    id: '2',
    title: 'Service Request Updated',
    message: 'Your electrical repair request has been updated',
    timestamp: '1 day ago',
    read: true,
    type: 'request'
  },
  {
    id: '3',
    title: 'Payment Successful',
    message: 'Payment for cleaning service has been processed',
    timestamp: '2 days ago',
    read: true,
    type: 'payment'
  }
];

export default function NotificationsScreen() {
  const router = useRouter();

  const renderNotificationItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={tw`flex-row items-start p-4 bg-white border-b border-gray-100 ${
        !item.read ? 'bg-blue-50' : ''
      }`}
    >
      <View style={tw`w-10 h-10 bg-primary/10 rounded-full items-center justify-center mr-4 mt-1`}>
        <MaterialIcons 
          name={item.type === 'provider' ? 'person-add' : item.type === 'request' ? 'update' : 'payment'} 
          size={20} 
          color={tw.color('primary')} 
        />
      </View>
      <View style={tw`flex-1`}>
        <View style={tw`flex-row items-center justify-between mb-1`}>
          <Text style={tw`text-base font-medium text-dark`}>{item.title}</Text>
          <Text style={tw`text-xs text-gray-500`}>{item.timestamp}</Text>
        </View>
        <Text style={tw`text-sm text-gray-600`} numberOfLines={2}>
          {item.message}
        </Text>
        {!item.read && (
          <View style={tw`w-2 h-2 bg-primary rounded-full mt-2`} />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      {/* Header */}
      <View style={tw`p-6 bg-primary`}>
        <Text style={tw`text-2xl font-bold text-white`}>Notifications</Text>
        <Text style={tw`text-white/80`}>Stay updated with your service requests</Text>
      </View>

      {/* Notifications List */}
      <FlatList
        data={mockNotifications}
        keyExtractor={(item) => item.id}
        renderItem={renderNotificationItem}
        ListEmptyComponent={
          <View style={tw`items-center py-8`}>
            <Text style={tw`text-gray-500`}>No notifications yet</Text>
          </View>
        }
      />
    </View>
  );
} 