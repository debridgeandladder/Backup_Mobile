import CustomTabBar, { TabItem } from '@/components/custom-tab-bar';
import { PAGES } from '@/consts/pages';
import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const TabIconWrapper = ({ focused, children }: { focused: boolean, children: React.ReactNode }) => {
  const style = useAnimatedStyle(() => ({
    transform: [{ scaleX: withSpring(focused ? 1 : 0) }]
  }))
  return (
    <View style={tw`flex-1`}>
      <Animated.View style={[tw`absolute`, style]} />
      {children}
    </View>
  )
}

const TabIcon = (name: keyof typeof MaterialIcons.glyphMap) => (
  { focused, color, size }: { focused: boolean, color: string, size: number }
) => (
  <TabIconWrapper focused={focused}>
    <MaterialIcons name={name} size={size} color={color} />
  </TabIconWrapper>
);

export default function SUTabsLayout() {
  const { theme, theme2 } = useThemeStrs()
  return (
    <>

      <SafeAreaView edges={{ bottom: 'maximum', top: 'maximum' }} style={tw`flex-1`}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: tw`hidden`,// h-20 bg-page-${theme} border-t border-card-${theme} shadow-xl`,
            tabBarActiveTintColor: tw.color(`primary`),
            tabBarInactiveTintColor: tw.color(`heading-${theme2}/50`),
            tabBarLabelStyle: tw`text-xs  font-semibold text-heading-${theme2}`,
            sceneStyle: tw`bg-transparent`,
            //tabBarItemStyle:tw`py-0.5`,

          }}
        >
          <Tabs.Screen
            name="home"
            options={{
              title: 'Home',
              tabBarIcon: TabIcon('home'),
            }}
          />
          <Tabs.Screen
            name="search"
            options={{
              title: 'Search',
              tabBarIcon: TabIcon('search'),
            }}
          />
          <Tabs.Screen
            name="activity"
            options={{
              title: 'Activity',
              tabBarIcon: TabIcon('history'),
            }}
          />
          <Tabs.Screen
            name="chat"
            options={{
              title: 'Chat',
              tabBarIcon: TabIcon('chat'),
            }}
          />
          <Tabs.Screen
            name="profile"
            options={{
              title: 'Profile',
            }}
          />
        </Tabs>
      </SafeAreaView>
      <CustomTabBar />
    </>
  );
} 
