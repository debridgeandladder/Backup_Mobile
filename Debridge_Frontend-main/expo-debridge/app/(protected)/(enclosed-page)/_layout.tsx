import CustomTabBar from "@/components/custom-tab-bar";
import tw from "@/libs/twrnc";
import { useThemeStr } from "@/store";
import { Stack } from "expo-router";
import React from "react";

export default function EnclosedPageLayout() {
  const theme = useThemeStr();

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: tw`bg-page-${theme}`,
        }}
      >
        <Stack.Screen
          name="account"
          options={{
            headerShown: false,
            headerTitle: "Account",
            animation: "slide_from_right",
            headerBackTitle: "Back",

          }}
        />
        <Stack.Screen
          name="dashboard"
          options={{
            headerShown: false,
            headerTitle: "Dashboard",
            animation: "slide_from_right",
            headerBackTitle: "Back",

          }}
        />
        <Stack.Screen
          name="settings"
          options={{
            headerShown: false,
            headerTitle: "Settings & Privacy",
            animation: "slide_from_right",
            headerBackTitle: "Back",

          }}
        />

        <Stack.Screen
          name="support"
          options={{
            headerShown: false,
            headerTitle: "Support ",
            animation: "slide_from_right",
            headerBackTitle: "Back",

          }}
        />
      </Stack>
    </>
  );
}
