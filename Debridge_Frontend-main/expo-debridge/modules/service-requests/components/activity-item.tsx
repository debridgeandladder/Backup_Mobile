import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface ActivityItemProps {
  item: {
    id: string;
    type: string;
    title: string;
    subtext: string;
    timeAgo: string;
    icon: string;
  };
  last: boolean;
}

export const ActivityItem = ({ item, last }: ActivityItemProps) => {
  const { theme, theme2 } = useThemeStrs();

  return (
    <View style={tw`px-4 py-3 bg-transparent ${!last ? 'mb-3' : ""}`}>
      <TouchableOpacity style={tw`flex-row items-center`}>
        <View style={tw`w-10 h-10 bg-primary/10 rounded-full items-center justify-center mr-3`}>
          <MaterialIcons name={item.icon as any} size={20} color={tw.color(`sub-paragraph-${theme2}`)} />
        </View>
        <View style={tw`flex-1`}>
          <Text style={tw`text-base font-medium text-paragraph-${theme2}`} numberOfLines={1}>
            {item.title}
          </Text>
          <View style={tw`flex-row items-center justify-between`}>
            <Text style={tw`text-sm text-sub-paragraph-${theme2}`} numberOfLines={1}>
              {item.subtext}
            </Text>
            <Text style={tw`text-xs text-sub-paragraph-${theme2}/50`}>
              {item.timeAgo}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};
