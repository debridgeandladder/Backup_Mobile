import { HomeHeader } from '@/components';
import Section from '@/components/section';
import { useScroll } from '@/hooks/useScroll';
import tw from '@/libs/twrnc';
import {
    ActivityItem,
    FloatingActionButton,
    Greeting,
    SlidingCategories
} from '@/modules/service-requests/components';
import { useLeadsStore } from '@/modules/service-requests/store';
import { useThemeStrs } from '@/store/theme-store';
import { useUserStore } from '@/store/user-store';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown, SharedValue } from 'react-native-reanimated';

// Mock data
const categories = [
  {
    title: 'Explore',
    cats: [
      { image: require('@/assets/cats/gardener.jpg'), text: "Gardener" },
      { image: require('@/assets/cats/private-chef.png'), text: "Private Chef" },
      { image: require('@/assets/cats/fitness-coach.png'), text: "Fitness Coach" },
    ]
  },
  {
    title: 'Popular',
    cats: [
      { image: require('@/assets/cats/painter.png'), text: "Painter" },
      { image: require('@/assets/cats/carpenter.jpg'), text: "Carpenter" },
      { image: require('@/assets/cats/photographer.jpg'), text: "Photographer" },
      { image: require('@/assets/cats/mechanic.jpg'), text: "Mechanic" },
    ]
  },
  {
    title: 'Party and Events',
    cats: [
      { image: require('@/assets/cats/dj.jpg'), text: "DJ" },
      { image: require('@/assets/cats/party-planner.jpg'), text: "Party Planner" },
      { image: require('@/assets/cats/caterer.jpg'), text: "Caterer" },
      { image: require('@/assets/cats/mc.jpeg'), text: "MC" },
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
  const { activeLeads, fetchUserLeads } = useLeadsStore();
  const hasActiveRequest = activeLeads.length > 0;

  useEffect(() => {
    if (userProfile?.id) {
      fetchUserLeads(userProfile.id);
    }
  }, [userProfile?.id, fetchUserLeads]);

  const { theme, theme2 } = useThemeStrs();

  return (
    <View style={tw.style(`flex-1`)}>
      <HomeHeader scrollY={scrollY as SharedValue<number>} />
      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        style={tw`flex-1`}
        contentContainerStyle={tw`py-20`}
      >
        <View style={tw`container py-4`}>
          <Greeting name={userProfile?.full_name} />
        </View>
        
        <View style={tw`py-6 container gap-5`}>
          <Animated.View
            entering={FadeInDown.duration(1000).delay(500)}
            style={tw`-ml-5 gap-6`}
          >
            {categories.map((cat, idx) => (
              <SlidingCategories
                key={cat.title + idx}
                header={cat.title}
                categories={cat.cats}
              />
            ))}
          </Animated.View>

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
      </Animated.ScrollView>

      {/* FAB */}
      <FloatingActionButton />
    </View>
  );
}
