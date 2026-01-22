import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { id } from 'zod/v4/locales';

interface Category {
  image: string;
  text: string;
}

interface SlidingCategoriesProps {
  header: string;
  categories: Category[];
}

export const SlidingCategories = ({ header, categories }: SlidingCategoriesProps) => {
  const { theme } = useThemeStrs();

  const handleSeeMore = () => {
    // TODO: Navigate to categories view
    console.log('Navigate to categories:', header);
  };

  const screenWidth = useWindowDimensions().width;
  return (
    <View style={tw`mb-2`}>
      <TouchableOpacity style={tw`flex-row items-center container mb-3`}>
        <Text style={tw` container text-lg font-bold ml-2 text-primary-${theme}`}>
          {header}
        </Text>
        <MaterialIcons
          name="chevron-right"
          size={22}
          color={tw.color(`primary-${theme}`)}
          style={tw``}
        />
      </TouchableOpacity>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={tw`container`}
        overScrollMode="never"
        scrollToOverflowEnabled
      >
        <View style={tw`container flex-row gap-2 `}>
          {categories.map((cat, idx) => (
            <Animated.View
              key={cat.text + idx}
              style={tw`w-[${screenWidth / 2 - 40}px] max-w-[180px] h-[140px] relative rounded-xl border-primary-${theme} overflow-hidden bg-card-${theme} justify-end`}
              entering={FadeInDown.duration(1000).delay(250 + 500 * Math.pow(idx, 0.8))}
            >
              <Image
                source={cat.image as any}
                style={tw`-1 w-full h-full absolute top-0 left-0 opacity-100`}
                resizeMode="cover"
              
              />
              <LinearGradient
                start={{ x: 0, y: 0.2 }}
                end={{ x: 0, y: 1.0 }}
                colors={['#00000000', tw.color('page-dark')!]}
                style={tw`absolute w-full h-full opacity-50`}
              />
              <View style={tw`w-full h-full justify-end p-3`}>
                <Text
                  style={tw`text-base text-white font-bold`}
                  numberOfLines={2}
                >
                  {cat.text}
                </Text>
              </View>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
      <TouchableOpacity onPress={handleSeeMore}>
        <Text style={tw`font-base text-primary/50 underline ml-auto container mt-1`}>
          Show all
        </Text>
      </TouchableOpacity>
    </View>
  );
};
