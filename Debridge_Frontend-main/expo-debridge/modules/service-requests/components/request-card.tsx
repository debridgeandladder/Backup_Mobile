import Card from '@/components/card';
import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';

interface RequestCardProps {
  title: string;
  serviceTag: string;
  urgent: boolean;
  totalProviders: number;
  foundProviders: number;
}

export const RequestCard = ({
  title,
  serviceTag,
  urgent,
  totalProviders,
  foundProviders
}: RequestCardProps) => {
  const { theme } = useThemeStrs();
  
  return (
    <Card style={tw`bg-primary-${theme} px-1 py-3`}>
      <View style={tw`px-4.5`}>
        <Text style={tw`text-lg font-bold h-[58px] text-white`} numberOfLines={2}>{title}</Text>
        <View style={tw`flex-row rounded-lg overflow-hidden justify-between`}>
          <View style={tw`flex-row bg-white/30 py-1 px-2 items-center`}>
            <MaterialIcons name="build" size={16} color="#fff" style={tw`mr-1`} />
            <Text style={tw`text-base font-medium text-white`}>{serviceTag}</Text>
          </View>
          {urgent && <Text style={tw`font-medium p-1 px-2 bg-white/30 text-white text-base`}>Urgent</Text>}
        </View>
      </View>

      {/* Horizontal Rule */}
      <View style={tw`w-[100%] bg-white h-px my-5 mb-4`} />

      <View style={tw`px-4.5 mb-1.5`}>
        <View style={tw`flex-row justify-between`}>
          <View style={tw`flex-row centered`}>
            <MaterialIcons name='people' color={'#fff'} style={tw`mr-1`} size={32} />
            <View style={tw`bg-white mb-0 rounded-lg rounded-tl-xl pl-1.5 pr-5 z-20 rounded-br-[90px]`}>
              <Text style={tw`text-primary-${theme} text-lg font-bold`}>{foundProviders}</Text>
            </View>
            <View style={tw`-ml-5 mt-1 border border-white/50 rounded-lg rounded-br-xl pr-1.5 pl-5 centered z-20 rounded-tl-[90px]`}>
              <Text style={tw`text-white/70 text-sm font-medium`}>{totalProviders}</Text>
            </View>
          </View>

          <View style={tw`bg-white px-2 py-0.5 rounded-lg`}>
            <Text style={tw`text-primary-${theme} font-medium text-base`}>Negotiate</Text>
          </View>
        </View>
      </View>
    </Card>
  );
};
