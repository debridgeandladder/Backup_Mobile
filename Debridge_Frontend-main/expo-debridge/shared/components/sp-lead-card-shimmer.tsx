import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store';
import { LinearGradient } from 'expo-linear-gradient';
import { createShimmerPlaceHolder } from 'expo-shimmer-placeholder';
import React from 'react';
import { View } from 'react-native';

const ShimmerPlaceHolder = createShimmerPlaceHolder(LinearGradient);

interface SPLeadCardShimmerProps {
    index?: number;
}

export const SPLeadCardShimmer = ({ index = 0 }: SPLeadCardShimmerProps) => {
    const theme = useThemeStr();

    return (
        <View style={tw`shadow-md-- overflow-hidden bg-white rounded-2xl --border-[0.4px] border-primary-${theme} px-1 py-4 pb-3`}>
            {/* Lead Content */}
            <View style={tw`px-3`}>
                {/* Time ago shimmer */}
                <View style={tw`flex-row justify-between mb-2`}>
                    <ShimmerPlaceHolder
                        style={tw`h-3 w-16 rounded`}
                    />
                    <View />
                </View>

                {/* Title shimmer */}
                <ShimmerPlaceHolder
                    style={tw`h-6 w-3/4 rounded mb-3`}
                />

                {/* Location shimmer */}
                <View style={tw`flex-row items-center mt-1 mb-3`}>
                    <ShimmerPlaceHolder
                        style={tw`h-3 w-4 rounded mr-1`}
                    />
                    <ShimmerPlaceHolder
                        style={tw`h-3 w-24 rounded`}
                    />
                </View>

                {/* Description shimmer */}
                <ShimmerPlaceHolder
                    style={tw`h-4 w-full rounded mb-1`}
                />
                <ShimmerPlaceHolder
                    style={tw`h-4 w-2/3 rounded mb-4`}
                />

                {/* Service tag and urgency shimmer */}
                <View style={tw`flex-row rounded-lg overflow-hidden justify-between mb-4`}>
                    <ShimmerPlaceHolder
                        style={tw`h-8 w-20 rounded`}
                    />
                    <ShimmerPlaceHolder
                        style={tw`h-8 w-16 rounded`}
                    />
                </View>

                {/* Bottom section shimmer */}
                <View style={tw`flex-row justify-between`}>
                    {/* Participants shimmer */}
                    <View style={tw`flex-row ml-2 centered`}>
                        <View>
                            <ShimmerPlaceHolder
                                style={tw`h-3 w-20 rounded mb-2`}
                            />
                            <View style={tw`flex-row centered`}>
                                <ShimmerPlaceHolder
                                    style={tw`h-5 w-5 rounded mr-1`}
                                />
                                <ShimmerPlaceHolder
                                    style={tw`h-6 w-8 rounded`}
                                />
                            </View>
                        </View>
                    </View>

                    {/* Secure lead button shimmer */}
                    <ShimmerPlaceHolder
                        style={tw`h-10 w-28 rounded`}
                    />
                </View>
            </View>
        </View>
    );
};
