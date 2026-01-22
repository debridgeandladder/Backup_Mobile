import { PAGES } from "@/consts/pages";
import { useDynamcicColors } from "@/hooks/useThemeStyles";
import tw from "@/libs/twrnc";
import { useUserRole } from "@/modules/auth/hooks";
import { UserRole } from "@/modules/auth/types";
import { useThemeStr } from "@/store/theme-store";
import { Redirect, Stack } from "expo-router";
import React from "react";

export default function SPLayout() {
  const theme = useThemeStr();

  const role = useUserRole();
  if (role !== UserRole.SERVICE_PROVIDER) return <Redirect href={PAGES.HOME} />;
  const { heading, primary } = useDynamcicColors()

  return (
    <Stack
      screenOptions={{
        headerStyle: tw`bg-${primary}`,
        headerTintColor: "white",
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          title: 'Home'
        }}
      />
      <Stack.Screen
        name="view-lead"
        options={{
          title: "Lead Details",
          headerShown: true,
          headerBackButtonDisplayMode: 'minimal'
        }}
      />

      <Stack.Screen
        name="search-leads"
        options={{
          title: "Search Leads",
          headerShown: false,
          //headerBackButtonDisplayMode: 'minimal'
        }}
      />

      <Stack.Screen
        name="view-secured-lead"
        options={{
          title: "Unlocked Lead",
          headerShown: true,

        }}
      />
      <Stack.Screen
        name="bought-lead"
        options={{
          title: "Lead Unlocked",
          headerShown: true,

        }}
      />
      <Stack.Screen
        name="activity"
        options={{
          title: "Activity",
          headerShown: true,
          headerBackButtonDisplayMode: 'minimal',
          headerBackButtonMenuEnabled: true
        }}
      />
      <Stack.Screen
        name="jobs"
        options={{
          title: "Ongoing Jobs",
          headerShown: true,
          headerBackButtonDisplayMode: 'minimal',
        }}
      />
    </Stack>
  );
}
