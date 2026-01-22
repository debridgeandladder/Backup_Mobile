import tw from "@/libs/twrnc";
import { useUserRole, useLogoutAuthUser, useSwitchAuthUserRole } from "@/modules/auth/hooks";
import { UserRole } from "@/modules/auth/types";
import { useLoadingOverlay, usePromptOverlay, useUserStore } from "@/store";
import { useSidebarStore } from "@/store/sidebar-store";
import { Ionicons } from "@expo/vector-icons";
import { router, useRouter } from "expo-router";
import React, { useCallback } from "react";
import {
  Pressable as RNPressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import Avatar from "./avatar";
import { PAGES } from "@/consts/pages";
import { useHeadingColor, usePrimaryColor } from "@/hooks/useThemeStyles";
import { useProviderServiceTags, } from "@/modules/profile/hooks/useServiceTags";

type SidebarItemType = {
  label: string;
  onPress?: () => void;
  danger?: boolean;
  icon?: any;
};

const SIDEBAR_WIDTH = 320;
const SidebarItem = ({ label, icon, onPress, danger }: SidebarItemType) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={tw`py-3 px-3 flex-row gap-3 rounded-full `}
    >
      <Ionicons
        name={icon || "add-circle-outline"}
        size={20}
        color={danger ? "#f00" : tw.color("paragraph-light")}
      />
      <Text
        style={tw`${danger ? "text-red-500" : "text-paragraph-light"
          } text-base font-medium`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const Pressable = Animated.createAnimatedComponent(RNPressable);
const Sidebar: React.FC = () => {

  const heading = useHeadingColor()
  const primary = usePrimaryColor()
  const router = useRouter()
  const isOpen = useSidebarStore((s) => s.isOpen);
  const close = useSidebarStore((s) => s.closeSidebar);
  const profile = useUserStore((s) => s.profile);
  const logoutMutation = useLogoutAuthUser();
  const switchRoleMutation = useSwitchAuthUserRole();
  const Loading = useLoadingOverlay();
  const Alert = usePromptOverlay();

  const closeSidebar = useCallback(() => {
    const t = setTimeout(close, 10);
    return () => clearTimeout(t);
  }, [close]);

  const NavigateTo = useCallback((route: string) => () => {
    for (let i = 0; i < 20; i++)
      console.log("NAVIGATE TO", route)
    router.push(route as any);
    closeSidebar();
  }, [closeSidebar, router]);

  const sheetStyle = useAnimatedStyle(
    () => ({
      transform: [
        {
          translateX: withSpring(isOpen ? 0 : -SIDEBAR_WIDTH, {
            duration: isOpen ? 220 : 50,
          }),
        },
      ],
    }),
    [isOpen]
  );

  const role = useUserRole()
  const menuItems: SidebarItemType[] = [
    // {kk
    //   label: "Dashboard",
    //   icon: "speedometer-outline",
    //   onPress: () => {
    //     router.push("/(protected)/dashboard" as any);
    //     closeSidebar();
    //   },
    // },
    /*
    role === UserRole.SERVICE_PROVIDER && {
      label: "Activity",
      icon: "list-outline",
      onPress: () => {
        router.push(PAGES.SP_ACTIVITY);
        closeSidebar();
      },
    },*/
    role === UserRole.SERVICE_PROVIDER && {
      label: "Dashboard",
      icon: "grid",
      onPress: NavigateTo(PAGES.DASHBOARD),
    },

    {
      label: "My Account",
      icon: "person-circle-outline",
      onPress: NavigateTo(PAGES.ACCOUNT),
    },

    {
      label: "Settings & Privacy",
      icon: "settings-outline",
      onPress: NavigateTo(PAGES.SETTINGS),
    },
    {
      label: "Contact Support",
      icon: "help-circle-outline",
      onPress: NavigateTo(PAGES.SUPPORT),
    },
    {
      label: "Switch to " + (role === UserRole.SERVICE_USER ? 'Service Provider' : 'Service User'),
      icon: "swap-horizontal-outline",
      onPress: async () => {
        try {
          closeSidebar();
          await switchRoleMutation.mutateAsync();
        } catch (err) {
          Alert.show('Failed to switch role', 'Error');
          await logoutMutation.mutateAsync();
          Loading.hide();
        }
      },
    },
    {
      label: "LOGOUT",
      icon: "log-out-outline",
      danger: true,
      onPress: async () => {
        closeSidebar();
        await logoutMutation.mutateAsync();
      },
    },
  ].filter(Boolean);

  const headingName = profile?.full_name;
  const sTags = useProviderServiceTags(profile?.id)
  const serviceTagName = sTags.data?.[0]?.name;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <Pressable
          key={"sidebar-backdrop"}
          entering={FadeIn}
          //exiting={FadeOut}
          style={tw`absolute inset-0 top-0 bg-black/30`}
          onPress={closeSidebar}
        />
      )}

      {/* Sheet */}
      <SafeAreaView
        style={[tw`flex-1 absolute h-full`, { pointerEvents: isOpen ? "auto" : "none" }]}
        edges={{ top: "maximum", bottom: "off" }}
      >
        <Animated.View
          //glassEffectStyle={"clear"}
          style={[
            tw`overflow-hidden left-0 top-0 h-full rounded-r-3xl bg-white border-2 border-soft-light shadow-2xl w-[${SIDEBAR_WIDTH}px] p-2`,
            sheetStyle,
          ]}
        >
          <TouchableOpacity 
            onPress={closeSidebar}
            style={tw`p-2 z-50 rounded-full absolute right-2 top-2`}
          >
            <Ionicons
              name="close"
              size={20}
              color={tw.color("sub-paragraph-light/50")!}
            />
          </TouchableOpacity>
          {/* <BgGradient /> */}
          <SafeAreaView
            style={tw`flex-1`}
            edges={{ top: "off", bottom: "maximum" }}
          >

            {/* Header */}
            <View onPress={NavigateTo(PAGES.ACCOUNT)}
              style={tw`bg-card-light flex-row items-center mb-4 border-paragraph-light/50 rounded-xl px-2 py-3`}
            >
              <Avatar
                firstname={headingName || ""}
                photoUrl={profile?.profile_image_url}
                size="xl"
                style={tw`mr-2`}
              />
              <View style={tw`justify-between flex-1`}>
                <Text
                  numberOfLines={1}
                  style={tw` text-lg font-semibold text-${heading}-light`}>
                  {headingName || "Menu"}
                </Text>
                <Text
                  style={tw` text-xs pt-1 font-normal text-${heading}-light/80`}
                  numberOfLines={1}
                >
                  {serviceTagName}
                </Text>
              </View>
            
            </View>

            {/* Items */}
            <View style={tw`flex-1 p-2`}>
              {menuItems.slice(0, -1).map((it, idx) => (
                <SidebarItem key={it.label + idx} {...it} />
              ))}

              <View style={tw`mt-auto`}>
                <SidebarItem {...menuItems[menuItems.length - 1]} />
              </View>
            </View>
          </SafeAreaView>
        </Animated.View>
      </SafeAreaView>
    </>
  );
};

export default Sidebar;
