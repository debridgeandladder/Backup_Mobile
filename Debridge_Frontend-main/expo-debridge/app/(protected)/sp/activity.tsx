import ActivityItem from '@/components/activity-item';
import tw from '@/libs/twrnc';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Mock activity data
const mockActivities = [
  {
    id: '1',
    type: 'new',
    providerName: 'John Doe',
    serviceType: 'Plumbing Service',
    timeAgo: '2hrs ago',
    status: 'new'
  },
  {
    id: '2',
    type: 'old',
    providerName: 'Mike Smith',
    serviceType: 'Electrical Repair',
    timeAgo: '1 day ago',
    status: 'old'
  },
  {
    id: '3',
    type: 'history',
    providerName: 'Sarah Johnson',
    serviceType: 'Cleaning Service',
    timeAgo: '3 days ago',
    status: 'completed'
  }
];

const tabs = [
  { id: 'new', label: 'New' },
  { id: 'old', label: 'Old' },
  { id: 'history', label: 'History' }
];

export default function SPActivityScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('new');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredActivities = mockActivities.filter(activity => activity.type === activeTab);

  const handleActivityPress = (activity: any) => {
    router.push('/sp/activity/' + activity.id as any);
  };

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      {/*
      <View style={tw`p-6 bg-primary`}>
        {/* <Text style={tw`text-2xl font-bold text-white`}>Activity</Text>
      </View> */}

      {/* Tabs */}
      <View style={tw`flex-row bg-white border-b border-gray-200`}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id)}
            style={tw`flex-1 py-4 items-center ${activeTab === tab.id ? 'border-b-2 border-primary' : ''
              }`}
          >
            <Text
              style={tw`text-base font-medium ${activeTab === tab.id ? 'text-primary' : 'text-gray-500'
                }`}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Activity List */}
      <FlatList
        data={filteredActivities}
        keyExtractor={(item) => item.id}
        contentContainerStyle={tw`p-6`}
        renderItem={({ item }) => (
          <ActivityItem
            id={item.id}
            providerName={item.providerName}
            serviceType={item.serviceType}
            timeAgo={item.timeAgo}
            onPress={() => handleActivityPress(item)}
          />
        )}
        ListEmptyComponent={
          <View style={tw`items-center py-8`}>
            <Text style={tw`text-gray-500`}>No activities found</Text>
          </View>
        }
      />
    </View>
  );
}
