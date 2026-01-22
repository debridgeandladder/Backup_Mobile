import Section from '@/components/section';
import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import React, { useState } from 'react';
import { Image, Text, useWindowDimensions, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';

interface Category {
  image: any;
  text: string;
}

interface CategoryGroup {
  title: string;
  cats: Category[];
}

interface CategoryCarouselProps {
  categories: CategoryGroup[];
}

export const CategoryCarousel = ({ categories }: CategoryCarouselProps) => {
  const { theme } = useThemeStrs();
  const [currentIdx, setCurrentIdx] = useState(0);
  const width = useWindowDimensions().width;

  return (
    <View style={tw`bg-primary-${theme} rounded-lg p-5`}>
      <Carousel
        data={categories}
        onSnapToItem={(i) => setCurrentIdx(i)}
        width={width - (40 + 40)}
        style={tw`w-full`}
        autoPlay
        loop
        height={310}
        renderItem={({ item, index }) => (
          <Section
            title={item.title}
            titleStyle={tw`text-white`}
            key={item.title + index}
          >
            <View style={tw`flex-row flex-wrap gap-4`}>
              {item.cats?.map((category, catIdx) => (
                <View
                  key={category.text + category.image + catIdx}
                  style={tw`p-4 gap-1 bg-white h-[124px] rounded-lg flex-1 min-w-[40%]`}
                >
                  <Image
                    source={category.image}
                    style={tw`rounded-lg w-full flex-1 bg-card-${theme}`}
                    resizeMode='cover'
                  />
                  <Text style={tw`text-sm+ w-full font-bold text-primary-${theme}`} numberOfLines={1}>
                    {category.text}
                  </Text>
                </View>
              ))}
            </View>
          </Section>
        )}
      />
      <View style={tw`flex-row centered gap-[5px] mt-3`}>
        {categories.map((_, idx) => (
          <View
            key={`explore-dot-${idx}`}
            style={tw`${idx === currentIdx ? 'bg-white' : `bg-card-${theme}`} rounded-full w-[5px] h-[5px]`}
          />
        ))}
      </View>
    </View>
  );
};
