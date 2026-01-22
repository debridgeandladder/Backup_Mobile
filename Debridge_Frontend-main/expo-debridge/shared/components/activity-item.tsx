import tw from '@/libs/twrnc';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Avatar from './avatar';

interface ActivityItemProps {
  id: string;
  providerName: string;
  serviceType: string;
  timeAgo: string;
  profileImage?: string;
  onPress?: () => void;
}

export const ActivityItem = ({
  providerName,
  serviceType,
  timeAgo,
  profileImage,
  onPress
}: ActivityItemProps) => {
  return (
    <TouchableOpacity
      style={tw`flex-row items-center p-4`}
      onPress={onPress}
    >
      <Avatar size='lg' style={tw`mr-2`} photoUrl={profileImage} firstname={providerName} />

      <View style={tw`flex-1`}>
        <Text style={tw`text-base font-medium text-dark`} numberOfLines={1}>
          {providerName}
        </Text>
        <View style={tw`flex-row items-center justify-between`}>
          <Text style={tw`text-sm text-gray-600`} numberOfLines={1}>
            {serviceType}
          </Text>
          <Text style={tw`text-xs text-gray-500`}>{timeAgo}</Text>
        </View>
      </View>
      {/* Right arrow icon using MaterialIcons */}
      <Text style={tw`ml-3`}>
        <MaterialIcons name="chevron-right" size={18} color={tw.color('gray-400')} />
      </Text>
    </TouchableOpacity>
  );
};

export default ActivityItem; 
