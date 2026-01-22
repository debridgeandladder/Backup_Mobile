import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface HomePageSearchBarProps {
  placeholder?: string;
  onPress: () => void;
  exampleServices?: string[];
}

export const HomePageSearchBar = ({ 
  placeholder = "What Services are you looking for?", 
  onPress,
  exampleServices = ['Painting', 'Fitness Coach', 'Plumbing']
}: HomePageSearchBarProps) => {
  const { theme2, theme } = useThemeStrs()
  
  return (
    <View>
      {/* Colored background bar */}
      <View style={tw`w-full bg-primary-${theme} h-4`} />
      
      {/* Search bar container */}
      <View style={tw`container z-20 -mt-4 relative`}>
        <TouchableOpacity
          style={tw`flex-row items-center bg-page-${theme} rounded-[20px] px-4 py-3 border-primary-${theme} border-[1.5px]`}
          onPress={onPress}
          activeOpacity={0.8}
        >
          <Ionicons name="search" size={24} color={tw.color(`primary-${theme}`)} />
          <Text numberOfLines={1} style={tw`ml-3 text-base font-normal text-paragraph-${theme}/50 flex-1`}>
            {placeholder}
          </Text>
        </TouchableOpacity>
      </View>
      
      {/* Example services section */}
      <View style={tw`w-full pt-8 pb-9 -mt-4 flex-row items-center centered gap-1 bg-primary-${theme} rounded-b-[20px]`}>
        <Text style={tw`text-base font-normal text-white mr-2`}>Eg:</Text>
        {exampleServices.map((service, idx) => (
          <TouchableOpacity
            key={service}
            style={tw`px-1.5 py-0.5 rounded-[5px] bg-card-${theme} justify-center items-center`}
            activeOpacity={0.7}
          >
            <Text style={tw`text-sm text-white/90 font-normal`}>{service}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default HomePageSearchBar; 