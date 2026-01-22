import TextInputField from '@/components/input';
import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

// Mock service categories
const serviceCategories = [
  { id: '1', name: 'Plumbing', icon: 'plumbing' },
  { id: '2', name: 'Electrical', icon: 'electrical-services' },
  { id: '3', name: 'Cleaning', icon: 'cleaning-services' },
  { id: '4', name: 'Carpentry', icon: 'carpentry' },
  { id: '5', name: 'Painting', icon: 'format-paint' },
  { id: '6', name: 'Gardening', icon: 'yard' },
  { id: '7', name: 'Moving', icon: 'local-shipping' },
  { id: '8', name: 'Repairs', icon: 'build' },
];

export default function SearchScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const { control } = useForm();

  const filteredCategories = serviceCategories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCategoryPress = (category: any) => {
    router.push(`/su/search/${category.id}`);
  };
  const { theme2, theme } = useThemeStrs()

  return (
    <View style={tw`flex-1 container`}>
      {/* Search Header */}
      <View style={tw`flex-row bg--500 h-auto w-full`}>
        <TouchableOpacity
          style={tw`centered`}
          onPress={router.back}
        >
          <Ionicons name='chevron-back' color={tw.color(`paragraph-${theme2}`)} size={20} />
        </TouchableOpacity>
        <TextInputField
          control={control}
          name="search"
          placeholder="Search"
          style={tw`flex-1`}
        />
      </View>

      {/* Service Categories */}
      <FlatList
        data={filteredCategories}
        keyExtractor={(item) => item.id}
        contentContainerStyle={tw`p-6`}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => handleCategoryPress(item)}
            style={tw`bg-white rounded-2xl p-4 mb-4 border border-soft`}
          >
            <View style={tw`flex-row items-center`}>
              <View style={tw`w-12 h-12 bg-primary / 10 rounded-full items-center justify-center mr-4`}>
                <MaterialIcons name={item.icon as any} size={24} color={tw.color('primary')} />
              </View>
              <Text style={tw`text-lg font-medium text-dark flex-1`}>{item.name}</Text>
              <MaterialIcons name="chevron-right" size={24} color={tw.color('gray-400')} />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
} 
