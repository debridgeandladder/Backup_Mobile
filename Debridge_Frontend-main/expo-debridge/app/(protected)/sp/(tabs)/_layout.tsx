import { LoadingPage } from '@/components';
import { CustomTabBar, TabItem } from '@/components/custom-tab-bar';
import { useProcessPendingTags } from '@/hooks';
import { useProviderProfileCheck } from '@/hooks/useProviderProfileCheck';
import tw from '@/libs/twrnc';
import { useThemeStrs, useUserStore } from '@/store';
import { Tabs, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SPTabLayout() {
  const { theme, theme2 } = useThemeStrs();

  const profile = useUserStore((s) => s.profile);
  const { isLoading ,incompleteProfile } = useProviderProfileCheck();
  useProcessPendingTags(profile?.id);

  if (isLoading||incompleteProfile) return <LoadingPage />;

  return (
    <SafeAreaView edges={{ bottom: 'maximum', top: 'maximum' }} style={tw`flex-1`}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: tw`hidden`, // Hide the default tab bar
          tabBarActiveTintColor: tw.color(`primary`),
          tabBarInactiveTintColor: tw.color(`heading-${theme2}/50`),
          tabBarLabelStyle: tw`text-xs font-semibold text-heading-${theme2}`,
          sceneStyle: tw`bg-transparent`,
        }}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="activity" />
        <Tabs.Screen name="notifications" />
      </Tabs>

      {/* Custom Tab Bar */}
      <CustomTabBar />
    </SafeAreaView>
  );
}
