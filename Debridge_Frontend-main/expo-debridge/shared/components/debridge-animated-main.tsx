import tw from "@/libs/twrnc";
import React, { useEffect } from "react";
import { StyleProp, Text, View, ViewStyle } from "react-native";
import Animated, {
  Easing,
  FadeInUp,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import SVG, { Circle as SVGCircle, Path as SVGPath } from "react-native-svg";
import TypeWriter from "./typewriter";
import { usePrimaryColor } from "@/hooks/useThemeStyles";
import { USER_ROLES } from "@/consts";
import { UserRole } from "@/modules/auth/types";

interface DebridgeAnimatedLogoProps {
  style?: StyleProp<ViewStyle>;
  light?: boolean;
  showTagline?: boolean;
  typewriter?: boolean;
  noAnimate?: boolean;
}

const Path = Animated.createAnimatedComponent(SVGPath);
const Circle = Animated.createAnimatedComponent(SVGCircle);
const Svg = Animated.createAnimatedComponent(SVG);
export default function AnimatedLogo({
  light,
  showTagline,
  typewriter,
  noAnimate,
}: DebridgeAnimatedLogoProps) {
  const finalCircle1Scale = 1;
  const finalCircle2Scale = 1;
  const finalAnimatedBridgeOffset = 400;
  const finalSvgTranslateY = 0;

  const animatedBridgeOffset = useSharedValue(
    noAnimate ? finalAnimatedBridgeOffset : 500
  );
  const animatedCircle1Scale = useSharedValue(
    noAnimate ? finalCircle1Scale : 0
  );
  const animatedCircle2Scale = useSharedValue(
    noAnimate ? finalCircle2Scale : 0
  );
  const svgTranslateY = useSharedValue(noAnimate ? finalSvgTranslateY : 70);

  const circle1AnimatedProps = useAnimatedProps(() => ({
    r: 37 * animatedCircle1Scale.value,
  }));

  const circle2AnimatedProps = useAnimatedProps(() => ({
    r: 42.5 * animatedCircle2Scale.value,
  }));

  const pathAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: animatedBridgeOffset.value,
  }));

  const svgAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: svgTranslateY.value }],
  }));

  useEffect(() => {
    if (noAnimate) return;
    // First circle scales from 0 to 1 over 500ms
    animatedCircle1Scale.value = withSpring(finalCircle1Scale, {
      duration: 500,
    });

    // Second circle scales from 0 to 1 over 5 seconds with delay after first animation
    animatedCircle2Scale.value = withDelay(
      300,
      withSpring(finalCircle2Scale, { duration: 250 })
    );

    // Bridge animation with delay 1000
    animatedBridgeOffset.value = withDelay(
      500,
      withTiming(finalAnimatedBridgeOffset, {
        duration: 400,
        easing: Easing.cubic,
      })
    );

    // SVG translation animation - slide up to final position
    svgTranslateY.value = withDelay(
      1600,
      withTiming(finalSvgTranslateY, { duration: 600 })
    );
  }, []);
  const primary = usePrimaryColor(UserRole.SERVICE_USER);
  return (
    <View style={tw`items-center`}>
      {/* <View style={tw`bg-white absolute right-full rounded-full w-[100px] h-[100px] border-[26px] border-${primary}`}/>
      <Image 
        source={IMAGES.bridgexLogoLine} 
        style={tw`w-[113px] h-[20px]`} 
        width={113}
        height={20}
        alt="BridgeX Logo"
        resizeMode="contain"
      />
      <View style={tw`bg-${primary} absolute shadow-xl left-full rounded-full w-[100px] h-[100px] border-[15px] border-white`}/> */}
      {/* <Animated.View entering={FadeInDown.delay(200)} style={tw`flex-row ${light ? '' : 'bg-white'} rounded-full w-[120px] h-[120px] scale-[0.75] overflow-hidden rounded-full centered`}>
        <Animated.Image
          entering={ZoomIn.delay(500)}
          source={IMAGES.bridgexLogo}
          // style={tw` ml-[25px] mt-[10px]`}
          // height={75}
          // width={88}
          style={tw`w-full drop-shadow-xl mt-[5px] rounded-full`}
          resizeMode="contain"
          alt="BridgeX Logo"
        />
      <View style={tw`relative`}>
        {/* Left white circle with ${primary} border */}
      <Svg
        width={282}
        height={100}
        viewBox="0 0 213 100"
        style={[tw`self-center shadow-xl shadow-black`, svgAnimatedStyle]}
      >
        {/* Left white circle with ${primary} border */}
        <Circle
          cx={20}
          cy={50}
          animatedProps={circle1AnimatedProps}
          fill="#fff"
          stroke={tw.color(`${primary}`)}
          strokeWidth={26}
        />

        {/* Center arc line */}
        <Path
          d="M4 35C48.5725 60.4555 73.3365 61.6019 117 34.4727"
          stroke={tw.color(`${primary}`)}
          strokeWidth={15}
          fill="none"
          strokeLinecap="round"
          transform={"translate(50, 20)"}
          strokeDasharray={500}
          animatedProps={pathAnimatedProps}
        />
        {/* Right ${primary} circle with white border */}
        <Circle
          cx={195}
          cy={50}
          animatedProps={circle2AnimatedProps}
          fill={tw.color(`${primary}`)}
          stroke="#fff"
          strokeWidth={15}
        />
      </Svg>
      <Animated.View
        style={tw`centered mt-[16px] gap-2`}
        entering={!noAnimate ? FadeInUp.duration(500).delay(1800) : undefined}
      >
        <Text
          style={tw`text-[34px]  font-bold ${
            light ? "text-black" : "text-white"
          }`}
        >
          <Text>Bridge</Text>
          <Text
            style={tw`${!light ? "text-white" : `text-${primary}`} text-[40px]`}
          >
            X
          </Text>
        </Text>
        {showTagline && typewriter ? (
          <TypeWriter
            fontSize={14}
            texts={["Your bridge to trusted services"]}
            style={tw.style(
              "text-sm font-medium-italic",
              light ? `text-${primary}` : "text-white"
            )}
            loop={false}
            cycleDelay={99999}
          />
        ) : (
          <Text
            style={tw.style(
              "text-sm font-medium-italic",
              light ? `text-${primary}` : "text-white"
            )}
          >
            Your bridge to trusted artisans
          </Text>
        )}
      </Animated.View>
    </View>
  );
}
