import tw from "@/libs/twrnc";
import { useUserRole } from "@/modules/auth/hooks";
import { UserRole } from "@/modules/auth/types";
import { useUserStore, useSettingsStore, SETTINGS_KEYS } from "@/store";
import { useLocationStore } from "@/store/location-store";
import { useSidebarStore } from "@/store/sidebar-store";
import { useThemeStore, useThemeStrs } from "@/store/theme-store";
import {
  FontAwesome,
  MaterialCommunityIcons,
  MaterialIcons
} from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from "react-native-reanimated";
import Avatar from "./avatar";
import Button from "./button";
import CustomBottomSheetModal from "./custom-bottom-sheet-modal";
import SearchBar from "./search-bar";
import { usePrimaryColor, useHeadingColor } from "@/hooks/useThemeStyles";
import { primaryFeintColor } from "@/tailwind.config";
import { USER_ROLES } from "@/consts";

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);
// Map UserRole to a display string for use in the header or elsewhere
const SEARCH_PLACEHOLDER: Partial<Record<UserRole, string>> = {
  [UserRole.SERVICE_USER]: "What Services are you looking for?",
  [UserRole.SERVICE_PROVIDER]: "What Services do you Offer?",
} as const;

const EXAMPLE_SERVICES = ["Painting", "Fitness Coach", "Plumbing"];

// In-file IconButton component with indicator
const IconButton = ({
  onPress,
  children,
  showIndicator = false,
  indicatorColor = "primary",
  style,
  ...props
}: {
  onPress?: () => void;
  children: React.ReactNode;
  showIndicator?: boolean;
  indicatorColor?: string;
  style?: any;
}) => (
  <TouchableOpacity onPress={onPress} style={[tw`relative`, style]} {...props}>
    {children}
    {showIndicator && (
      <View
        style={[
          tw`absolute -top-1 right-0 w-2 h-2 rounded-full`,
          tw`bg-${indicatorColor}`,
        ]}
      />
    )}
  </TouchableOpacity>
);

export const HomeHeader = ({
  scrollY,
  hideSearchBar = true,
}: {
  //@ts-expect-error
  scrollY?: Animated.SharedValue<number>;
  hideSearchBar?: boolean;
}) => {
  const settings = useSettingsStore((s) => s.settings);
  const setSetting = useSettingsStore((s) => s.setSetting);
  const available = settings[SETTINGS_KEYS.LOCATION] ?? true;
  const [isAvailabilitVisible, setIsAvailabilitVisible] = useState(false);

  // Example: notification/chat indicator state
  const [hasNotification, setHasNotification] = useState(true);
  const [hasChat, setHasChat] = useState(false);

  const role = useUserRole();
  const openSheet = () => {
    setIsAvailabilitVisible(true);
  };

  const openSidebar = useSidebarStore((s) => s.openSidebar);
  const onMenuPress = () => openSidebar();
  const onNotificationPress = () => setHasNotification((v) => !v);
  const onChatPress = () => setHasChat((v) => !v);

  const { theme, theme2 } = useThemeStrs();
  const primary = usePrimaryColor();
  const heading = useHeadingColor();
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  const location = useLocationStore((s) => s.addressString);

  const profile = useUserStore((s) => s.profile);
  const onProfilePress = () => router.push('/account');
  const isServiceProvider = role === UserRole.SERVICE_PROVIDER;
  const handleSearch = () => isServiceProvider && router.push("/sp/search-leads");


  const animScale = useDerivedValue(
    () => interpolate(scrollY?.value!, [65, 70], [0, 1], "clamp"),
    [scrollY]
  );

  // Animated style for search bar wrapper
  const searchBarWrapperStyle = useAnimatedStyle(() => {
    //const translateY = 1 * animScale.value;
    //const width = 100 - (25 * animScale.value);
    const marginTop = withTiming(4 * (24 - 24 * animScale.value));
    const scale = withTiming(1 - 0.225 * animScale.value);
    const opacity = withTiming(1 - 1 * animScale.value)
    return {
      marginTop,
      transform: [{ scale }],
      opacity
    };
  });
  //
  // Animated style for the lowest view margin top
  const lowestViewStyle = useAnimatedStyle(() => {
    const marginTop = withTiming(4 * (52 - 62 * animScale.value));
    return {
      marginTop,
    };
  });

  /*
  const topViewAnimatedStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(animScale.value, [0, 0.2], ['#ffffff00', || '#21A66444']);

    return { borderColor };
  });
  */

  const textColor = `${primary}-${theme2}`;
  return (
    <>
      <View style={tw`centered w-full relative z-50 `} pointerEvents="box-none">
        <Animated.View
          style={[
            tw`flex-row  relative z-10 min-w-full centered items-center py-2 border-b-2 border-${primary}/20  container w-full`,
            //topViewAnimatedStyle,
          ]}
        >
          {/* Left Section - Menu Icon */}
          <IconButton onPress={onMenuPress}>
            <FontAwesome
              name="bars"
              size={22}
              color={tw.color(textColor)}
            />
          </IconButton>

          {/* Center Section - Location Box */}
          <View style={tw`flex-1`} />

          <AnimatedTouchableOpacity
            onPress={openSheet}
            style={[
              tw` absolute flex-row centered px-4 py-2 bg-card-${theme} rounded-full`,
            ]}
          >
            <MaterialIcons
              name="location-pin"
              size={16}
              color={tw.color(textColor)}
              style={tw`mr-2`}
            />
            <Text
              numberOfLines={1}
              style={tw`text-${heading}-${theme2} font-medium text-sm mr-2`}
            >
              {available
                ? location || (
                  <ActivityIndicator
                    size={"small"}
                    color={tw.color(`${heading}-${theme}`)}
                  />
                )
                : "Unavailable"}
            </Text>
            {available && <View style={tw`w-2 h-2 bg-${primary} rounded-full`} />}
          </AnimatedTouchableOpacity>

          {/* Right Section */}
          <View style={tw`flex-row centered gap-2`}>
            {/* <IconButton
            onPress={onNotificationPress}
            showIndicator={hasNotification}
            indicatorColor="primary"
          >
            <Ionicons name="notifications-outline" size={22} color={tw.color(`paragraph-${theme2}`)} />
          </IconButton>
           <IconButton
             onPress={onNotificationPress}
             showIndicator={hasNotification}
             indicatorColor={primary}
           >
            <Ionicons name="chatbubble-outline" size={22} color={tw.color(`paragraph-${theme2}`)} />
          </IconButton> */}


            <IconButton
              onPress={onProfilePress}
              style={tw`rounded-full w-8 h-8 bg-${primary}/30 centered`}
            >
              <Avatar
                firstname={profile?.full_name || ""}
                photoUrl={profile?.profile_image_url}
                size="md"
                style={tw`w-full h-full rounded-full`}
              />
            </IconButton>

          </View>
        </Animated.View>

        {/*<Animated.View style={ [ tw`w-full bg-${primary}-${theme} h-4` ,animatedOpacityStyle] } pointerEvents="none" />*/}

        {!hideSearchBar && (
          <Animated.View
            style={[
              tw`container z-10 mx-auto absolute w-full shadow-md`,
              { shadowOffset: 50 },
              searchBarWrapperStyle,
            ]}
          >
            <SearchBar
              placeholder={SEARCH_PLACEHOLDER[role!]}
              onPress={handleSearch}
            />
          </Animated.View>
        )}
        {/* 
      <Animated.View 
        style={[
           tw`w-full pt-8 pb-9 mt-10 absolute flex-row items-center centered gap-1 bg-${primary}-${theme} rounded-b-[20px]`,
          lowestViewStyle
        ]}
        pointerEvents="none"
      >
        <Text style={tw`text-base font-normal text-white mr-2`}>Eg:</Text>
        {EXAMPLE_SERVICES.map((service, idx) => (
          <TouchableOpacity
            key={service}
            style={tw`px-1.5 py-0.5 rounded-[5px] bg-card-${theme} justify-center items-center`}
            activeOpacity={0.7}
          >
            <Text style={tw`text-sm text-white/>90 font-normal `}>{service}</Text>
          </TouchableOpacity>
        ))}
      </Animated.View>
      */}
      </View>

      {/* Availability Bottom Sheet */}
      <CustomBottomSheetModal
        visible={isAvailabilitVisible}
        onClose={() => setIsAvailabilitVisible(false)}
        heading="Update Availability"
        snapPoints={["40%", "80%"]}
      >
        <View style={tw`flex-col flex-1 `}>
          <View>
            {available ? (
              <Text
                style={tw`text-lg font-normal text-${heading}-${theme2} mb-4 text-center`}
              >
                Available at <Text style={tw`font-bold`}>{location}</Text>
              </Text>
            ) : (
              <Text
                style={tw`text-sm font-normal text-paragraph-${theme2} mb-4 text-center`}
              >
                You won't see new leads in your area on the platform because
                your availability is turned off.
              </Text>
            )}
          </View>
          <View style={tw`flex-col py-5`}>
            {available ? (
              <>
                <Button
                  type="primary"
                  text="Keep Availability On"
                  onPress={() => setSetting(SETTINGS_KEYS.LOCATION, true)}
                  style={tw`mb-2`}
                  pill
                />
                <Button
                  type="ghost"
                  text="Turn Availability Off"
                  pill
                  onPress={() => setSetting(SETTINGS_KEYS.LOCATION, false)}
                />
              </>
            ) : (
              <>
                <Button
                  type="primary"
                  text="Turn Availability On"
                  onPress={() => setSetting(SETTINGS_KEYS.LOCATION, true)}
                  style={tw`mb-2`}
                  pill
                />
                <Button
                  type="ghost"
                  text="Keep Availability Off"
                  onPress={() => setSetting(SETTINGS_KEYS.LOCATION, false)}
                  pill
                />
              </>
            )}
          </View>
        </View>
      </CustomBottomSheetModal>
    </>
  );
};
