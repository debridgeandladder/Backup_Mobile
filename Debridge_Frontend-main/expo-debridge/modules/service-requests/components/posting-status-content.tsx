import { Button } from "@/components";
import BridgexLogoSmall from "@/components/bridgex-logo-small";
import tw from "@/libs/twrnc";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { AnimatedBar } from "./animated-bar";

interface PostingStatusContentProps {
    activeLead: any;
    preRequestHeading: string;
    preRequestSubText: string;
    posting_status?: "posting" | "posted" | null;
    connectingProviders: boolean;
    connectedProviders: number;
    onCancelPressed: () => void;
}

export const PostingStatusContent: React.FC<PostingStatusContentProps> = ({
    activeLead,
    preRequestHeading,
    preRequestSubText,
    posting_status,
    connectingProviders,
    connectedProviders,
    onCancelPressed,
}) => {
    return (
        <>
            <View style={tw` container pt-6 `}>
                <Text
                    style={tw`${activeLead?.title ? "text-center" : ""
                        } text-primary font-semibold text-base`}
                >
                    {activeLead?.title || "Your Request"}
                </Text>
                <View
                    style={tw`mt-2.5 border-primary border container py-16 relative rounded-lg centered`}
                >
                    <BridgexLogoSmall
                        style={tw`absolute rounded-full top-0 right-0 scale-20`}
                    />
                    <Animated.Text
                        entering={FadeIn}
                        exiting={FadeIn}
                        style={tw`text-primary text-heading font-bold text-lg`}
                    >
                        {preRequestHeading}
                    </Animated.Text>

                    <View style={tw`flex h-1 mt-4 mb-3 flex-row gap-0.5 w-[168px]`}>
                        <AnimatedBar
                            loading={!!posting_status}
                            loaded={Boolean(
                                posting_status === "posted" || connectingProviders
                            )}
                        />
                        <AnimatedBar
                            loading={connectingProviders}
                            loaded={Number(connectedProviders) > 0}
                        />
                    </View>
                    <Animated.Text
                        entering={FadeIn}
                        exiting={FadeIn}
                        style={tw`text-paragraph-light text-heading font-normal text-base`}
                    >
                        {preRequestSubText}
                    </Animated.Text>
                    {connectedProviders <= 0 && (
                        <Button
                            pill
                            text={"cancel"}
                            onPress={onCancelPressed}
                            type={"ghost"}
                            textStyle={tw`text-sm+ font-medium`}
                            style={tw` bg-transparent mx-auto border border-primary mt-[28px] mb-3`}
                            small
                        />
                    )}
                </View>
            </View>
            <LinearGradient
                colors={["#ffffff00", tw.color("primary")!]}
                style={[
                    tw`absolute bottom-0 w-[120%] h-[40%]`,
                    { pointerEvents: "none" },
                ]}
            />
        </>
    );
};

