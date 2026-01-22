import tw from "@/libs/twrnc";
import { useLoadingOverlayStore } from "@/store";
import { useThemeStrs } from "@/store/theme-store";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  ActivityIndicator,
  Text,
  View
} from "react-native";
import Animated, { FadeInDown, FadeOut, ZoomIn } from "react-native-reanimated";
import BridgexLogoSmall from "./bridgex-logo-small";
import { useDynamcicColors, usePageRole } from "@/hooks/useThemeStyles";
import { USER_ROLES } from "@/consts";

export const LoadingOverlay = ({ }) => {
  const { theme, theme2 } = useThemeStrs();
  const { primary: primaryColor, heading: headingColor } = useDynamcicColors();

  const role = usePageRole()
  const isSP = role === USER_ROLES.SERVICE_PROVIDER

  const visible = useLoadingOverlayStore((s) => s.visible);
  const message = useLoadingOverlayStore((s) => s.message);
  const heading = useLoadingOverlayStore((s) => s.heading);
  // // Hide loading overlay when route changes
  // useEffect(() => {
  //   hide();
  //   console.log('Hidden Loading overlay::w')
  // }, [pathname,hide]);

  if (!visible) return null;
  return (
    <Animated.View
      entering={FadeInDown.duration(300)}
      exiting={FadeOut.duration(300)}
      style={[
        tw`bg-black/60 absolute left-0 top-0 justify-center items-center z-50 w-full h-full`,
      ]}
    >
      <View style={tw`flex-1 justify-center items-center container py-4 w-full`}>
        <Animated.View
          entering={ZoomIn.springify(500)}
          exiting={FadeOut.duration(300)}
          style={tw`bg-page-${theme2} shadow-xl py-6 min-h-[40%] rounded-[30px] centered overflow-hidden container w-full`}
        >
          <LinearGradient
            colors={[tw.color(headingColor + "-light3")!, tw.color(`bg-page-${theme2}`) + '00'!]}
            style={tw`absolute -z-10 top-0 w-[120%] h-[100px]`}
          />
          <View style={tw`items-center gap-4`}>
            {/* Bridge Logo */}
            <View
              style={tw`h-20 rounded-full ${isSP ? '' : 'w-20 border'} border-${primaryColor}-${theme} justify-center items-center mb-5`}
            >
              {/* <Animated.Image
                source={IMAGES.bridgexLogoSmall}
                style={tw`w-14 h-14`}
                resizeMode="contain"
              /> */}
              <BridgexLogoSmall light={role === USER_ROLES.SERVICE_PROVIDER} />
            </View>

            {/* Heading */}
            {heading && (
              <Text
                style={tw`text-paragraph-${theme2} text-xl font-semibold text-center px-4`}
              >
                {heading}
              </Text>
            )}

            {/* Activity Indicator */}
            <ActivityIndicator
              size="large"
              color={tw.color(`${headingColor}-${theme2}`)}
            />

            {/* Loading Message */}
            <Text
              style={tw`text-paragraph-${theme2} text-lg font-medium mt-2 text-center px-4`}
            >
              {message}
            </Text>
          </View>
        </Animated.View>
      </View>
    </Animated.View>
    //): 
  );
};
