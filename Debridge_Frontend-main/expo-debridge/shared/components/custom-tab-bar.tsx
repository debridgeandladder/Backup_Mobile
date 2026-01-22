import { PAGES } from '@/consts/pages';
import { useDynamcicColors } from '@/hooks/useThemeStyles';
import tw from '@/libs/twrnc';
import { useUserRole } from '@/modules/auth/hooks';
import { UserRole } from '@/modules/auth/types';
import { useThemeStr } from '@/store/theme-store';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Href, router, useSegments } from 'expo-router';
import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export interface TabItem {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  icon2?: keyof typeof Ionicons.glyphMap;
  link: Href;
}

interface CustomTabBarProps {
  //tabs: TabItem[];
  style?: any;
}

export const allTabs: Partial<Record<UserRole, TabItem[]>> = {
  [UserRole.SERVICE_USER]: [
    {
      title: 'Home',
      icon: 'home-outline' as const,
      icon2: 'home' as const,
      link: PAGES.SU_HOME,
    },
    {
      title: 'History',
      icon: 'time-outline',
      icon2: 'time',
      link: PAGES.SU_ACTIVITY,
    },
    {
      title: 'Profile',
      icon: 'person-outline' as const,
      icon2: 'person' as const,
      link: PAGES.ACCOUNT,
    },
  ],
  [UserRole.SERVICE_PROVIDER]: [
    {
      title: 'Home',
      icon: 'home-outline',
      icon2: 'home',
      link: PAGES.SP_HOME,
    },
    {
      title: 'Activity',
      icon: 'briefcase-outline',
      icon2: 'briefcase',
      link: PAGES.SP_ACTIVITY,
    },
    {
      title: 'Notifications',
      icon: 'notifications-outline',
      icon2: 'notifications',
      link: PAGES.SP_NOTIFICATIONS,
    },
  ]
};

export const CustomTabBar: React.FC<CustomTabBarProps> = ({ style }) => {
  const theme = useThemeStr();
  const { primary, heading } = useDynamcicColors();
  const segments = useSegments();
  const isActive = (link: string) => {
    return link.includes(segments[segments.length - 1]);
  };

  const role = useUserRole()
  const tabs = allTabs[role!]!

  useEffect(() => {
    tabs.forEach(tab => router.prefetch(tab.link as any))
  }, [])

  return (
    <>
      <View style={[
        tw` pt- pb-5 bg-page-${primary}: bg-white -${theme}/100 border-t-2 border-t-${primary}/20 shadow-lg-aa rounded-t-xl w-full z-20 absolute bottom-0 flex-row items-center justify-between container gap-2`,
        style
      ]}>
        {tabs.map((tab, index) => {
          const active = isActive(tab.link as any);
          const activeColor = tw.color(`${primary}`);
          const inactiveColor = tw.color(`black/30`);

          return (
            <TouchableOpacity
              key={tab.title}
              onPress={() => router.push(tab.link as any)}
              style={tw`flex-1 centered py-1 pt-3`}
            >
              <Ionicons
                name={true && tab.icon2 ? tab.icon2 : tab.icon}
                size={24}
                color={active ? activeColor : inactiveColor}
              />
              <Text
                style={[
                  tw.style(`text-xs mt-1`,
                    active ? ` font-semibold` : `font-normal`)
                  , { color: active ? activeColor : inactiveColor }]
                }
              >
                {tab.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </>
  );
};

export default CustomTabBar; 
