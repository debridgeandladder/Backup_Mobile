import tw from '@/libs/twrnc';
import { useAllServiceTags } from '@/modules/profile/hooks/useServiceTags';
import { useThemeStr } from '@/store';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';

interface LeadInfoBadgesProps {
  serviceTagId: string;
  leadType: 'urgent' | 'flexible';
}

export const LeadInfoBadges = ({ serviceTagId, leadType }: LeadInfoBadgesProps) => {
  const theme = useThemeStr();
  const { data: serviceTags } = useAllServiceTags(true);
  const serviceTagName = serviceTags?.find(tag => tag.id === serviceTagId)?.name;

  const isUrgent = leadType === 'urgent';
  const urgencyBgColor = isUrgent ? `bg-red-50` : `bg-soft-${theme}/40`;

  return (
    <View style={tw`flex-row rounded-lg overflow-hidden justify-between`}>
      <View style={tw`flex-row rounded-md bg-soft-${theme}/40 py-1 px-4 items-center`}>
        <Ionicons name="build-outline" size={16} color={tw.color(`paragraph-${theme}`)} style={tw`mr-1`} />
        <Text style={tw`text-sm font-medium text-paragraph-${theme}`}>
          {serviceTagName}
        </Text>
      </View>

      <View style={tw`flex-row items-center font-medium p-1 rounded-md px-4 ${urgencyBgColor}`}>
        <Text style={tw`text-paragraph-${theme} text-sm mr-1`}>
          {isUrgent ? 'Urgent' : 'Flexible'}
        </Text>
        {isUrgent&&<Ionicons name={isUrgent ? "alert-circle-outline" : "ellipsis-horizontal-circle-outline"} size={16} color={tw.color(`paragraph-${theme}`) ?? 'red'} />}
      </View>
    </View>
  );
};
