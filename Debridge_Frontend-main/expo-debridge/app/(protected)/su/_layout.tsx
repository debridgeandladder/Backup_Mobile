import createStackHeader from "@/components/stack-header";
import tw from "@/libs/twrnc";
import { useUserRole } from "@/modules/auth/hooks";
import { UserRole } from "@/modules/auth/types";
import { useThemeStrs } from "@/store/theme-store";
import { Redirect, Stack } from "expo-router";

export default function SULayout() {
  const { theme } = useThemeStrs();

  const role = useUserRole();
  if (role !== UserRole.SERVICE_USER)
    return <Redirect href="/home" />;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: tw`bg-transparent`,
      }}
    >
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="create-request"
        options={{
          headerShown: true,
          title: "Request a Service",
          animation: "none",
          animationDuration: 0,

          ...createStackHeader(theme, true),
        }}
      />
      <Stack.Screen
        name="request-success"
        options={{
          headerShown: true,
          title: "Request Success",
        }}
      />

      <Stack.Screen
        name="profile/edit"
        options={{
          title: "Edit Profile",
        }}
      />
      <Stack.Screen
        name="notifications"
        options={{
          title: "Notifications",
        }}
      />
      <Stack.Screen
        name="support"
        options={{
          title: "Support",
        }}
      />
      <Stack.Screen
        name="search/[id]"
        options={{
          title: "Search",
        }}
      />
      <Stack.Screen
        name="chat/[id]"
        options={{
          title: "Chat",
        }}
      />
      <Stack.Screen
        name="activity/[id]"
        options={{
          title: "Activity",
        }}
      />
      <Stack.Screen
        name="job-in-progress"
        options={{
          headerShown: false,
          //title: "Job in Progress",
          //...createStackHeader(theme, true),
        }}
      />
    </Stack>
  );
}
