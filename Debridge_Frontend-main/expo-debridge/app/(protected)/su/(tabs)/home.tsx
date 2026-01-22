import { HomeHeader, LoadingPage } from '@/components';
import Section from '@/components/section';
import { useScroll } from '@/hooks/useScroll';
import { CATEGORY_IMAGES } from '@/libs';
import tw from '@/libs/twrnc';
import { useActiveUserLeads } from '@/modules/service-requests/hooks';
import {
  ActivityItem,
  Greeting,
  NewLead,
  SlidingCategories
} from '@/modules/service-requests/components';
import { useActiveLead } from '@/modules/service-requests/components/active-lead-hooks';
import { useUserStore } from '@/store/user-store';
import { useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown, SharedValue } from 'react-native-reanimated';
// Mock data
const categories = [
  {
    title: 'Explore',
    cats: [
      { image: CATEGORY_IMAGES.vet, text: "Veterinary" },
      { image: CATEGORY_IMAGES.gardener, text: "Gardener" },
      { image: CATEGORY_IMAGES.privateChef, text: "Private Chef" },
      { image: CATEGORY_IMAGES.fitnessCoach, text: "Fitness Coach" },
    ]
  },
  {
    title: 'Popular',
    cats: [
      { image: CATEGORY_IMAGES.painter, text: "Painter" },
      { image: CATEGORY_IMAGES.carpenter, text: "Carpenter" },
      { image: CATEGORY_IMAGES.photographer, text: "Photographer" },
      { image: CATEGORY_IMAGES.mechanic, text: "Mechanic" },
    ]
  },
  {
    title: 'Party and Events',
    cats: [
      { image: CATEGORY_IMAGES.dj, text: "DJ" },
      { image: CATEGORY_IMAGES.partyPlanner, text: "Party Planner" },
      { image: CATEGORY_IMAGES.caterer, text: "Caterer" },
      { image: CATEGORY_IMAGES.mc, text: "MC" },
    ]
  },
];

const mockRecentActivity = [
  {
    id: '1',
    type: 'service_request',
    title: 'Plumbing Service Requested',
    subtext: 'Requested from John Doe',
    timeAgo: '2hrs ago',
    icon: 'plumbing'
  },
  {
    id: '2',
    type: 'rating',
    title: 'Rated Electrician Service',
    subtext: '5 stars given to Mike Smith',
    timeAgo: '1 day ago',
    icon: 'star'
  }
];

export default function SUHome() {
  const { scrollY, scrollHandler } = useScroll();
  const router = useRouter();
  const userProfile = useUserStore(s => s.profile);
  const hasActiveRequest = true


  const { isLoading: isLoadingActiveLead } = useActiveUserLeads();

  if (isLoadingActiveLead) {
    return (<LoadingPage />);
  }

  return (
    <View style={tw.style(`flex-1`)}>
      <HomeHeader scrollY={scrollY as SharedValue<number>} />
      <Animated.ScrollView
        onScroll={scrollHandler}
        //scrollEventThrottle={16}
        style={tw`flex-1 `}
        contentContainerStyle={tw`py-2 pb-10 `}
      >
        <View style={tw`container py-4`}>
          <Greeting name={userProfile?.full_name} />
        </View>

        <View style={tw`py-6 gap-5 `}>
          <Animated.View
            entering={FadeInDown.duration(1000).delay(500)}
            style={tw`-ml-5 gap-2`}
          >
            {categories.map((cat, idx) => (
              <SlidingCategories
                key={cat.title + idx}
                header={cat.title}
                categories={cat.cats}
              />
            ))}
          </Animated.View>

          {/*
          <View style={tw`container `}>
            <Section title="Recent Activity">
              {mockRecentActivity.map((item, idx) => (
                <ActivityItem
                  key={item.id}
                  item={item}
                  last={idx === (mockRecentActivity.length - 1)}
                />
              ))}
            </Section>
          </View>
          */}
        </View>
      </Animated.ScrollView>

      {/* FAB  */}
      <NewLead />
    </View>
  );
} 
