import AnimatedLogo from "@/components/debridge-animated-main";
import tw from "@/libs/twrnc";
import { PropsWithChildren } from "react";
import { View } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

export const LogoLayout = ({
  children,
  showTagline,
  animate,
}: PropsWithChildren & { showTagline?: boolean; animate?: boolean }) => {
  return (
    <View
      style={[
        tw`flex-1 container items-center justify-center gap-10`,
        tw`px-10 `,
      ]}
    >
      <Animated.View
        entering={FadeInUp.duration(600)}
        style={tw`items-center flex w-full mt-[35%] h-[30%] `}
      >
        <AnimatedLogo
          animate={animate}
          showTagline={showTagline}
          style={tw`flex-1 w-full h-full`}
        />
      </Animated.View>
      <Animated.View entering={FadeInDown.duration(800)} style={tw`px- w-full`}>
        {children}
      </Animated.View>
    </View>
  );
};
