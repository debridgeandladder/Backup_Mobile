import { Card, HomeHeader } from '@/components';
import SearchBar from '@/components/search-bar';
import Section from '@/components/section';
import tw from '@/libs/twrnc';
import { ActiveLeadCard } from '@/modules/service-requests/components';
import { useLeadsStore } from '@/modules/service-requests/store';
import { useThemeStrs } from '@/store/theme-store';
import { useUserStore } from '@/store/user-store';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ScrollView, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn, FadeInLeft, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

// Mock data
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

const FAButton = () => {
  const overlayScale = useSharedValue(0);
  const router = useRouter()
  const navigate = () => {
    router.navigate('/su/create-request', {})
    overlayScale.value = withTiming(0, { duration: 100 });
  }
  useEffect(() => {
    router.prefetch('/su/create-request');
    overlayScale.value = 0;
  }, [overlayScale, router])

  const handlePress = () => {
    overlayScale.value = withTiming(1, { duration: 250, },
      (finished,) => {
        if (finished) {
          runOnJS(navigate)()
        }
      }
    )
  }

  const overlayStyle = useAnimatedStyle(() => ({
    transform: [{ scale: overlayScale.value }],
    transformOrigin: 'center',
    opacity: overlayScale.value,
  }), [])

  const size = useWindowDimensions().height * 2

  const { theme } = useThemeStrs()

  return (
    <View style={tw`absolute elevation-[10000] centered z-[10000] bottom-6 right-6 `} >
      <TouchableOpacity
        onPress={handlePress}
        style={tw`w-16 h-16 bg-primary-${theme} rounded-full items-center justify-center shadow-lg`}
      >
        <MaterialIcons name="add" size={28} color="white" />
      </TouchableOpacity>
      <Animated.View
        pointerEvents={'none'}
        style={[
          tw`bg-primary bg-primary-${theme} absolute rounded-full origin-center w-[${size}px] h-[${size}px] `,
          overlayStyle
        ]}
      />
    </View>
  )
}

const RecentActivityItem = ({ item, last }: { item: any; last: boolean }) => {
  const { theme, theme2 } = useThemeStrs()

  return (
    <Card style={tw`px-4 py-3 ${!last ? 'mb-3' : ""}`}>
      <TouchableOpacity style={tw.style(
        `flex-row items-center`,
      )}>
        <View style={tw`w-10 h-10 bg-primary/10 rounded-full items-center justify-center mr-3`}>
          <MaterialIcons name={item.icon} size={20} color={tw.color(`sub-paragraph-${theme2}`)} />
        </View>
        <View style={tw`flex-1`}>
          <Text style={tw`text-base font-medium text-paragraph-${theme2}`} numberOfLines={1}>{item.title}</Text>
          <View style={tw`flex-row items-center justify-between`}>
            <Text style={tw`text-sm text-sub-paragraph-${theme2} `} numberOfLines={1}>{item.subtext}</Text>
            <Text style={tw`text-xs text-sub-paragraph-${theme2}/50 `}>{item.timeAgo}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Card>
  )
}

const Greeting = ({ name = 'User' }) => {

  const { theme2 } = useThemeStrs()

  return (
    <View style={tw`flex-row items-centered mt-4`}>
      <Animated.Text entering={
        FadeIn.rotate('30deg').springify(500).duration(1000)
      } style={tw`text-3xl`}>👋</Animated.Text>
      <Animated.Text
        entering={FadeInLeft.delay(1000)}
        style={tw`ml-2 text-2xl font-bold text-heading-${theme2}`}>
        Welcome, {(name?.split?.(' ')[0]) || 'User'}!
      </Animated.Text>
    </View>
  )
}

export default function SUHome() {
  const router = useRouter();
  const userProfile = useUserStore(s => s.profile);
  const { activeLeads, fetchUserLeads } = useLeadsStore();
  const hasActiveRequest = activeLeads.length > 0;

  React.useEffect(() => {
    if (userProfile?.id) {
      fetchUserLeads(userProfile.id);
    }
  }, [userProfile?.id, fetchUserLeads]);

  const handleCreateRequest = () => {
    router.push('/su/create-request');
  };

  const handleSearch = () => {
    router.push('/su/search');
  };

  const handleChat = () => {
    router.push('/su/chat');
  };

  const { theme, theme2 } = useThemeStrs()

  return (
    <View style={tw.style(`flex-1`)}>
      <HomeHeader />
      <ScrollView style={tw`flex-1`} contentContainerStyle={tw`pb-20`}>
        <View style={tw`container py-4`}>
          <SearchBar onPress={handleSearch} />
          <Greeting name={userProfile?.full_name} />
        </View>
        <View style={tw`py-6 container`}>
          {/* Pending Requests */}
          <Section card title="Active Request">
            {/* Show ActiveLeadCard with dummy data */}
            <Card style={tw`w-full`}>
              <ActiveLeadCard
                lead={{
                  id: '1',
                  userId: 'user123',
                  title: 'Need a plumber for bathroom repair - urgent service required',
                  description: 'Bathroom sink is clogged and water is backing up. Need immediate assistance.',
                  serviceType: 'Plumbing',
                  serviceTags: ['urgent', 'weekend', 'emergency'],
                  location: {
                    latitude: 0,
                    longitude: 0,
                    address: '123 Main St, Accra, Ghana',
                  },
                  status: 'open',
                  purchasedBy: [],
                  expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                  createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
                  updatedAt: new Date(),
                }}
                matchedCount={1}
                totalProviders={3}
              />
              <TouchableOpacity
                onPress={handleCreateRequest}
                style={tw`mt-4 border-2 border-dashed border-primary-${theme}/30 rounded-xl p-6 items-center`}
              >
                <MaterialIcons name="add" size={32} color={tw.color(`primary-${theme}`)} />
                <Text style={tw`text-normal font-medium text-primary-${theme} mt-2`}>Request A Service</Text>
              </TouchableOpacity>
            </Card>

          </Section>

          {/* Quick Actions */}
          <Section title="Pending Actions">
            <View style={tw`items-center mb-4`}>
              <Text style={tw`text-sub-paragraph-${theme2} mb-4`}>No pending actions</Text>
            </View>
            <View style={tw`flex-row justify-between`}>

              <TouchableOpacity
                style={tw`flex-1 items-center py-4 mx-1`}
              >
                <View style={tw`w-12 h-12 bg-primary/10 rounded-full items-center justify-center mb-2`}>
                  <MaterialIcons name="star" size={28} color={tw.color('primary')} />
                </View>
                <Text style={tw`text-sm font-medium text-sub-paragraph-${theme2}  text-center`}>Rate Provider</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleChat}
                style={tw`flex-1 items-center py-4 mx-1`}
              >
                <View style={tw`w-12 h-12 bg-primary/10 rounded-full items-center justify-center mb-2`}>
                  <MaterialIcons name="chat" size={28} color={tw.color('primary')} />
                </View>
                <Text style={tw`text-sm font-medium text-sub-paragraph-${theme2} text-center`}>Chat Provider</Text>
              </TouchableOpacity>
            </View>
          </Section>

          {/* Recent Activity */}
          <Section title="Recent Activity">
            {mockRecentActivity.map((item, idx) => (
              <RecentActivityItem key={item.id} item={item} last={idx === (mockRecentActivity.length - 1)} />
            ))}
          </Section>
        </View>
      </ScrollView>

      {/* FAB  */}
      <FAButton />
    </View>
  );
} 
