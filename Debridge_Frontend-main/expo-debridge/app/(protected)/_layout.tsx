import { LoadingPage, Sidebar } from "@/components";
import CreateStackHeader, { createStackHeader } from "@/components/stack-header";
import { useUpdateLocation } from "@/libs";
import tw from "@/libs/twrnc";
import { useFirstSignup, useSetFirstSignup, } from "@/modules/auth/hooks";
import { useSettingsStore, useSyncSettings, useThemeStr, useUserStore } from "@/store";
import { Redirect, Stack } from "expo-router";
import React, { useEffect } from "react";

export default function ProtectedLayout() {
  const profile = useUserStore((s) => s.profile);
  const profileLoading = useUserStore((s) => s.isProfileLoading);
  const theme = useThemeStr();
  useSetFirstSignup();
  useSyncSettings();

  // useEffect(() => {
  //   setAttemptedProfileLoad(false);
  // }, [pathname]);

  // // Try to load profile if not attempted yet
  // useEffect(() => {
  //   if (!attemptedProfileLoad) {
  //     (async () => {
  //       const result = await loadProfile();
  //       setAttemptedProfileLoad(true);
  //       // If we got a profile with id, reset attempted to false (success)
  //       if (result && result.id) {
  //         setAttemptedProfileLoad(false);
  //       }
  //     })();
  //   }
  // }, [attemptedProfileLoad, loadProfile]);

  // // If attempted load, not loading, and no profile, navigate to /auth
  // useEffect(() => {
  //   if (
  //     attemptedProfileLoad &&
  //     !profileLoading &&
  //     !profile?.id
  //   ) {
  //     router.replace("/auth");
  //   }
  //   // If we got a profile, reset attempted
  //   if (profile?.id && attemptedProfileLoad) {
  //     setAttemptedProfileLoad(false);
  //   }
  // }, [attemptedProfileLoad, profileLoading, profile?.id, router]);

  // Initialize location services

  useUpdateLocation();

  // Show loading page if loading profile
  console.log("Checking profile loading state...");
  if (profileLoading) {
    return <LoadingPage />;
  }
  console.log("Profile loading complete. Checking if profile exists...");
  if (!profile?.id) {
    return <Redirect href={'/auth/login'} />;
  }
  console.log("Profile found, proceeding to render layout.");



  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: tw`bg-page-${theme}`,
          headerBackTitle: "",
        }}
      >
        <Stack.Screen
          name="all-actions"
          options={{
            headerShown: true,
            headerTitle: "All Actions",
            ...CreateStackHeader(theme, theme === "light"),
            animation: "slide_from_left",
            headerBackTitle: "Home",
          }}
        />
        <Stack.Screen
          name="provider/[id]"
          options={{
            headerShown: true,
            headerTitle: "",
            headerShadowVisible: true,
            ...CreateStackHeader("light", theme === "light"),
            animation: "slide_from_right",
            headerBackTitle: "Back",
            headerBackButtonDisplayMode: "minimal",
          }}
        />
        <Stack.Screen
          name="account"
          options={{
            headerShown: true,
            headerTitle: profile?.role === 'service_provider' ? "Provider Profile" : "User Profile",
            headerShadowVisible: true,
            ...CreateStackHeader("light", theme === "light"),
            animation: "slide_from_right",
            headerBackTitle: "Back",
            headerBackVisible: true,
            headerBackButtonDisplayMode: "minimal",
          }}
        />

        <Stack.Screen
          name="job-tracking/[id]"
          options={{
            headerShown: true,
            title: "Job Success Tracking",
            ...createStackHeader(theme, true),
          }}
        />
        <Stack.Screen
          name="provider-setup"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
      <Sidebar />
    </>
  );
}
