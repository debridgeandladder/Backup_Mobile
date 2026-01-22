import { Avatar } from '@/components';
import tw from '@/libs/twrnc';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';

interface EnhancedProviderProfileCardProps {
    fullName?: string;
    photoUrl?: string | null;
    service?: string;
    serviceTags?: Array<{ id: string; name: string }>;
    rating?: number;
    bio?: string;
    isVerified?: boolean;
    isOnline?: boolean;
    completedJobs?: number;
    email?: string;
    phoneNumber?: string;
}

const EnhancedProviderProfileCard: React.FC<EnhancedProviderProfileCardProps> = ({
    fullName = '',
    photoUrl,
    service = '',
    serviceTags = [],
    rating = 100,
    bio = '',
    isVerified = false,
    isOnline = false,
    completedJobs = 0,
    email,
    phoneNumber,
}) => {
    const ratingStars = (Number(rating || 0) / 100.0) * 5.0;

    return (
        <View style={tw`bg-white rounded-3xl p-5 shadow-sm border border-soft-light`}>
            {/* Header Section */}
            <View style={tw`flex-row items-start gap-4 mb-4`}>
                <Avatar
                    firstname={fullName || ''}
                    photoUrl={photoUrl || undefined}
                    size="lg"
                />

                <View style={tw`flex-1`}>
                    <View style={tw`flex-row items-center justify-between mb-1`}>
                        <View style={tw`flex-row items-center gap-2 flex-1`}>
                            <Text style={tw`font-semibold text-base text-heading-light`}>
                                {fullName || 'Provider Name'}
                            </Text>
                            {isVerified && (
                                <Ionicons
                                    name="checkmark-circle"
                                    size={20}
                                    color={tw.color('primary')}
                                />
                            )}
                        </View>
                    </View>

                    {/* Service and Rating Row */}
                    <View style={tw`flex-row items-center justify-between mb-2`}>
                        {service && (
                            <Text style={tw`font-normal text-xs text-paragraph-light`}>
                                {service}
                            </Text>
                        )}
                        <View style={tw`flex-row items-center gap-1`}>
                            <Ionicons
                                name="star"
                                size={14}
                                color={tw.color('primary')}
                            />
                            <Text style={tw`font-semibold text-sm text-heading-light`}>
                                {ratingStars.toFixed(1)}
                            </Text>
                        </View>
                    </View>

                    {/* Service Tags */}
                    {serviceTags.length > 0 && (
                        <View style={tw`flex-row flex-wrap gap-1.5 mt-2`}>
                            {serviceTags.slice(0, 3).map((tag) => (
                                <View
                                    key={tag.id}
                                    style={tw`bg-primary/10 rounded-full px-2 py-0.5`}
                                >
                                    <Text style={tw`text-xs text-primary font-medium`}>
                                        {tag.name}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    )}
                </View>
            </View>

            {/* Bio Section */}
            {bio && (
                <Text style={tw`text-sm text-sub-paragraph-light mb-4 leading-5`}>
                    {bio}
                </Text>
            )}

            {/* Stats Section */}
            <View style={tw`flex-row items-center justify-between pt-4 border-t border-soft-light`}>
                <View style={tw`items-center`}>
                    <Text style={tw`font-semibold text-base text-heading-light`}>
                        {completedJobs}
                    </Text>
                    <Text style={tw`text-xs text-sub-paragraph-light mt-0.5`}>
                        Jobs Done
                    </Text>
                </View>

                <View style={tw`items-center`}>
                    <View style={tw`flex-row items-center gap-1.5`}>
                        <View
                            style={tw`rounded-full w-2 h-2 ${isOnline ? 'bg-primary' : 'bg-sub-paragraph-light/30'
                                }`}
                        />
                        <Text
                            style={tw`text-xs font-medium ${isOnline ? 'text-primary' : 'text-sub-paragraph-light'
                                }`}
                        >
                            {isOnline ? 'Online' : 'Offline'}
                        </Text>
                    </View>
                </View>

                {/* Contact Info (if available) */}
                {(email || phoneNumber) && (
                    <View style={tw`items-center`}>
                        <Ionicons
                            name="call-outline"
                            size={16}
                            color={tw.color('primary')}
                        />
                        <Text style={tw`text-xs text-sub-paragraph-light mt-0.5`}>
                            Contact
                        </Text>
                    </View>
                )}
            </View>
        </View>
    );
};

export default EnhancedProviderProfileCard;

