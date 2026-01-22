import { logMessage } from "@/libs";
import tw from "@/libs/twrnc";
import React from "react";
import { View } from "react-native";
import Animated, {
    interpolateColor,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

interface AnimatedBarProps {
    loaded: boolean;
    loading: boolean;
}

export const AnimatedBar: React.FC<AnimatedBarProps> = ({
    loaded,
    loading,
}) => {
    const progressStyle = useAnimatedStyle(
        () => ({
            transform: [{ scaleX: withTiming(loaded ? 1 : 0, { duration: 1500 }) }],
        }),
        [loaded]
    );

    const pulse = useSharedValue(0);

    React.useEffect(() => {
        if (!loading) pulse.value = 0;
        else
            pulse.value = withRepeat(
                withTiming(1, { duration: 1000 }),
                -1,
                true
            );
    }, [loading]);

    const inactiveColor = tw.color("black/50") || "#00000050";
    const pendingColor = tw.color("pending/50") || "#FBBC0580";

    const bgStyle = useAnimatedStyle(
        () => ({
            backgroundColor: interpolateColor(
                loading ? pulse.value : 0,
                [0, 1],
                [inactiveColor, pendingColor]
            ),
        }),
        [loading]
    );

    logMessage("ANI BAR", "stuff", { loaded, loading });
    return (
        <Animated.View style={[tw`flex-1 rounded-full overflow-hidden`, bgStyle]}>
            <Animated.View
                style={[
                    tw`flex-1 w-full h-full bg-primary`,
                    progressStyle,
                    { transformOrigin: "left" },
                ]}
            />
        </Animated.View>
    );
};

