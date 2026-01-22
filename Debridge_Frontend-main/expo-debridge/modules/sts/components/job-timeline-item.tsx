import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import tw from '@/libs/twrnc';
import { useDynamcicColors } from '@/hooks/useThemeStyles';

interface TimelineItemProps {
    title: string;
    description?: string;
    date: string;
    time: string;
    isLast?: boolean;
    icon?: keyof typeof Ionicons.glyphMap;
    iconColor?: string;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
    title,
    description,
    date,
    time,
    isLast = false,
    icon = 'checkmark-circle',
    iconColor,
}) => {


    const { primary, heading } = useDynamcicColors()
    const defaultIconColor = iconColor || tw.color(`${primary}`);

    return (
        <View style={tw`flex-row`}>
            {/* Timeline Line & Icon */}
            <View style={tw`items-center mr-4`}>
                <View
                    style={tw`w-12 h-12 rounded-full bg-${primary}/10 items-center justify-center border-2 border-${primary}`}
                >
                    <Ionicons name={icon} size={24} color={defaultIconColor} />
                </View>
                {!isLast && (
                    <View style={tw`w-0.5 bg-${primary}/20 mt-2`} />
                )}
            </View>

            {/* Content */}
            <View style={tw`flex-1 ${!isLast ? 'pb-8' : 'pb-2'}`}>
                <Text style={tw`font-semibold text-base text-${heading}-light mb-1`}>
                    {title}
                </Text>
                {description && (
                    <Text style={tw`text-sm text-paragraph-light mb-2`}>
                        {description}
                    </Text>
                )}
                <View style={tw`flex-row items-center gap-0.25`}>
                    <Ionicons
                        name="calendar-outline"
                        size={14}
                        color={tw.color('sub-paragraph-light')}
                    />
                    <Text style={tw`text-xs text-sub-paragraph-light`}>{date}</Text>
                    <View style={tw`flex-1`} />
                    <Ionicons
                        name="time-outline"
                        size={14}
                        color={tw.color('sub-paragraph-light')}
                        style={tw`ml-2`}
                    />
                    <Text style={tw`text-xs text-sub-paragraph-light`}>{time}</Text>
                </View>
            </View>
        </View>
    );
};

