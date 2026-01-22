import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import tw from '@/libs/twrnc';
import { Button, HomeHeader, Hr, MediaGallery } from '@/components';
import { usePublicProviderQuery } from '@/modules/profile/hooks/usePublicProvider';
import { useProviderServiceTags, useAllServiceTags } from '@/modules/profile/hooks/useServiceTags';
import { navigateToChatRoom } from '@/modules/chat/utils/navigateToChatRoom';
import { usePromptOverlay, useUserStore, useThemeStr } from '@/store';
import { useChatByLead } from '@/modules/chat/hooks/useChatQueries';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from './provider-profile-bio-card';
import { useGetLeadById } from '../hooks';

import { format, isToday } from 'date-fns';
import { LinearGradient } from 'expo-linear-gradient';
import BgGradient from '@/components/bg-gradient';
import Animated, { FadeInDown, useSharedValue } from 'react-native-reanimated';
import { RatingsCard, } from '@/modules/ratings/components';
import { useProviderScore } from '@/modules/ratings/hooks';
import { useCreateSTSMutation, useSTSByChatRoom } from '@/modules/chat/hooks';
import { STSState } from '@/modules/chat/types';

// Extracted function for modal content (outside component)
const renderRequestDetailsModal = (lead: any, jobDescription: string, mediaImages: string[], addressString: string | undefined, serviceTagName: string | undefined, theme: string) => (
    <View style={tw`gap-4`}>
        {lead?.title && (
            <View>
                <Text style={tw`font-semibold text-heading-light mb-1`}>Request</Text>
                <Text style={tw`text-paragraph-light`}>{lead.title}</Text>
            </View>
        )}
        {jobDescription && jobDescription !== "No description provided." && (
            <View>
                <Text style={tw`font-semibold text-heading-light mb-1`}>Description</Text>
                <Text style={tw`text-paragraph-light`}>{jobDescription}</Text>
            </View>
        )}
        {mediaImages.length > 0 && (
            <View>
                <Text style={tw`font-semibold text-heading-light mb-1`}>Media</Text>
                <MediaGallery images={mediaImages} theme={theme} />
            </View>
        )}
        {addressString && (
            <View>
                <Text style={tw`font-semibold text-heading-light mb-1`}>Location</Text>
                <Text style={tw`text-paragraph-light`}>{addressString}</Text>
            </View>
        )}
        {/*serviceTagName && (
            <View>
                <Text style={tw`font-semibold text-heading-light mb-1`}>Service Type</Text>
                <Text style={tw`text-paragraph-light`}>{serviceTagName}</Text>
            </View>
        )*/}
        <Hr style={tw`w-full h-px flex-1 bg-soft-light`} />
        {lead?.created_at && (
            <Text style={tw`text-paragraph-light`}>{format(new Date(lead.created_at), 'MMM dd, yyyy')}</Text>
        )}
    </View>
);

interface JobInProgressProps {
    provider_id: string;
    leadId: string;
}

const waitingStatuses = [
    { text: 'On Time', style: 'text-green-500' },
    { text: 'Slow', style: 'text-orange-500' },
    { text: 'Delayed', style: 'text-red-500' },
];

const JobInProgress: React.FC<JobInProgressProps> = ({
    provider_id,
    leadId,
}) => {
    const router = useRouter();
    const Alert = usePromptOverlay();
    const theme = useThemeStr();
    const providerProfile = usePublicProviderQuery(provider_id);
    const providerStag = useProviderServiceTags(provider_id);
    const profile = useUserStore(s => s.profile);
    const room_id = useChatByLead(leadId, provider_id).data?.room_id;

    // Get lead data for request details
    const { data: lead } = useGetLeadById(leadId);
    const addressString = lead?.location?.town;
    const { data: allServiceTags } = useAllServiceTags();
    const serviceTagName = allServiceTags?.find(tag => tag.id === lead?.service_tag_id)?.name;

    const providerRating = useProviderScore(provider_id);

    console.log("PROVIDER RATING", { providerRating });

    // Check for expired lead
    useEffect(() => {
        if (lead?.status === 'expired') {
            Alert.show(
                'Job Complete?',
                'Is this job complete?',
                [
                    { text: 'No', style: 'default', },
                    {
                        text: 'Yes',
                        style: 'default',
                        onPress: () => setShowRatingCard(true)
                    }
                ],
                'info'
            );
        }
    }, [lead?.status]);

    // Handle description as string[] - first item is text, rest are images
    const descriptionArray: string[] = Array.isArray(lead?.description)
        ? lead?.description
        : [lead?.description || "No description provided."];
    const jobDescription = descriptionArray[0] || "No description provided.";
    const mediaImages = descriptionArray
        .slice(1)
        .filter((img: string) => img && img.trim() !== "");

    const createSTSMutation = useCreateSTSMutation();
    const { data: stsData, isLoading: isSTSDataLoading, isError, refetch: refetchSTS } = useSTSByChatRoom(room_id!);

    // Create STS if it doesn't exist
    useEffect(() => {
        if (Boolean(stsData || isSTSDataLoading || createSTSMutation.isPending)
            ||
            !Boolean(leadId && room_id && profile?.id && provider_id)) return;
        createSTSMutation.mutate({
            lead_id: leadId as string,
            chat_room_id: room_id as string,
            service_user_id: profile?.id as string,
            service_provider_id: provider_id as string,
        });
    }, [
        leadId,
        room_id,
        stsData?.id,
        profile?.id,
        provider_id,
        isSTSDataLoading,
        createSTSMutation.isPending,
    ]);

    const formatDateTime = (date: string | null | undefined): string => {
        if (!date) return 'Not yet';

        const dateObj = new Date(date);
        if (isToday(dateObj)) {
            return format(dateObj, 'hh:mm a');
        } else {
            return format(dateObj, 'MMM dd, yyyy hh:mm a');
        }
    };

    const jobTrackingData = {
        jobStartTime: formatDateTime(stsData?.initiated_at),
        providerArrivalTime: formatDateTime(stsData?.onsite_at),
        //jobEndTime: '12:30 PM',
        jobCompletionTime: formatDateTime(stsData?.completed_at),
        ///waitingTime: '15 minutes',
        //waitingStatus: 'On Time',
    };

    // Dummy pricing data
    const providersPriceQuote = 5000;

    const onMessage = () => {
        navigateToChatRoom({
            leadId,
            userId: profile?.id!,
            providerId: provider_id,
            roomId: room_id!,
        });
    };

    const [showRatingCard, setShowRatingCard] = useState(false);
    const handleRateProvider = () => {
        setShowRatingCard(true);
    };

    const handleJobTrackingPress = () => {
        router.push(`/job-tracking/${leadId}`);
    };


    if (!providerProfile.data) return <View />;

    const fullName = providerProfile.data.user.full_name || '';
    const photoUrl = providerProfile.data.user.profile_image_url;
    const rating = providerProfile.data.rating_percentage;
    const jobsCompleted = providerProfile.data.completed_jobs;
    const isOnline = providerProfile.data.is_online;
    const bio = providerProfile.data.bio || '';
    const email = providerProfile.data.user.email;
    const phoneNumber = providerProfile.data.user.phone_number;

    const profession = providerStag.data


    return (
        <SafeAreaView style={tw`bg-page-primary flex-1`} edges={['left', 'right']}>
            <StatusBar barStyle={'dark-content'} />
            <SafeAreaView edges={['top']} className='bg-transparent' >
                <HomeHeader hideSearchBar title="Job In Progress" theme={theme} />
            </SafeAreaView>

            <View style={tw`flex-1`}>
                <BgGradient
                    inverted={true}
                />

                <ScrollView
                    style={tw`flex-1 `}
                    contentContainerStyle={tw`pb-[50%]`}
                    showsVerticalScrollIndicator={false}
                >

                    {/* Service Provider Profile Card */}
                    <View style={tw`relative bg-primary flex-[0.5] pt-10 rounded-t-[0px] container rounded-[28px] pb-6 shadow-xl`}>

                        <View style={tw`absolute bg-primary bottom-full h-[200%] w-[200%] left-0`} />
                        {/* <LinearGradient
                            colors={['#000000DD', tw.color('primary') || '#000000']}
                            start={[0, 0]}
                            end={[0.2, 0.5]}
                            style={tw`absolute bottom-0 left-0 w-[200%] h-[150%]`}
                        />*/}

                        <Text style={tw`mt-12 mx-auto text-white font-semibold text-2xl`}>
                            Youre Job is in progress!
                        </Text>
                        <Text style={tw`mt-12 mb-2 text-white mx-auto text-sm t font-regular`}>
                            You've awarded this job to Provider {providerProfile.data.user.full_name.slice(0, fullName.indexOf(' ') + 1)}
                        </Text>



                        <ProfileCard
                            style={tw`border-2 border-[] bg-transparent bg-page-light/85`}
                            fullName={fullName}
                            service={profession?.[0]?.name || ''}
                            rating={Number(rating) || 0}
                            bio={bio}
                            isverified={providerProfile.data.user.emailverified && providerProfile.data.user.phoneverified}
                            profile_image_url={providerProfile.data.user.profile_image_url}
                            // @ts-ignore - ProfileCard accepts these handlers but types are incorrect
                            handleChat={onMessage}
                            phoneNumber={phoneNumber}
                            // @ts-ignore
                            handleRate={handleRateProvider}
                        />

                    </View>

                    {/* Price and Request Details Cards */}
                    <View style={tw`flex-row gap-4 container mt-4`}>
                        {/* Price Card */}
                        <TouchableOpacity
                            style={tw`flex-1 border-[0.4px] border-primary/50 bg-white rounded-3xl p-4 items-center justify-center`}
                            activeOpacity={0.8}
                        >
                            <Text style={tw`text-xs text-paragraph-light mb-1`}>Price Quote</Text>
                            <Text style={tw`text-2xl font-bold text-heading-light`}>NGN {providersPriceQuote.toLocaleString()}</Text>
                        </TouchableOpacity>

                        {/* Request Details Card */}
                        <TouchableOpacity
                            style={tw`flex-1 border-[0.4px] border-primary/50 bg-white rounded-3xl p-4 items-center justify-center`}
                            activeOpacity={0.8}
                            onPress={() => {
                                Alert.show(
                                    'Request Details',
                                    renderRequestDetailsModal(lead, jobDescription, mediaImages, addressString, serviceTagName, theme),
                                    [{ text: 'Close', style: 'default', onPress: () => Alert.hide() }],
                                    'info'
                                );
                            }}
                        >
                            <Ionicons name="information-circle-outline" size={32} color={tw.color('primary')} />
                            <Text style={tw`text-sm font-semibold text-heading-light mt-2`}>Request Details</Text>
                        </TouchableOpacity>
                    </View>


                    {/* Job Tracking Details Card */}
                    <View style={tw`container`}>
                        <View
                            style={tw`bg-white rounded-3xl p-5 mt-4 h-full border-[0.4px] border-primary`}
                        >
                            <TouchableOpacity
                                onPress={handleJobTrackingPress}
                                style={tw`flex-row items-center justify-between mb-4`}>
                                <Text style={tw`font-semibold text-lg text-heading-light`}>
                                    Progress Tracking
                                </Text>
                                <Ionicons
                                    name="chevron-forward"
                                    size={20}
                                    color={tw.color('heading-light/65')}
                                />
                            </TouchableOpacity>

                            <View style={tw`gap-3`}>

                                {/* Job Start Time */}
                                <View style={tw`flex-row items-center justify-between py-2`}>
                                    <View style={tw`flex-row items-center gap-2`}>
                                        <Ionicons
                                            name="play-circle-outline"
                                            size={18}
                                            color={tw.color('primary')}
                                        />
                                        <Text style={tw`text-sm text-paragraph-light`}>ProviderSelected</Text>
                                    </View>
                                    <Text style={tw`text-sm font-semibold text-heading-light`}>
                                        {jobTrackingData.jobStartTime}
                                    </Text>
                                </View>


                                {/* Provider Arrival Time */}
                                <View style={tw`flex-row items-center justify-between py-2 `}>
                                    <View style={tw`flex-row items-center gap-2`}>
                                        <Ionicons
                                            name="time-outline"
                                            size={18}
                                            color={tw.color('primary')}
                                        />
                                        <Text style={tw`text-sm text-paragraph-light`}>Provider Arrived</Text>
                                    </View>
                                    <Text style={tw`text-sm font-semibold text-heading-light`}>
                                        {jobTrackingData.providerArrivalTime}
                                    </Text>
                                </View>

                                {/* Job Start Time */}
                                <View style={tw`flex-row items-center justify-between py-2`}>
                                    <View style={tw`flex-row items-center gap-2`}>
                                        <Ionicons
                                            name="stop-circle-outline"
                                            size={18}
                                            color={tw.color('primary')}
                                        />
                                        <Text style={tw`text-sm text-paragraph-light`}>Job Completion</Text>
                                    </View>
                                    <Text style={tw`text-sm font-semibold text-heading-light`}>
                                        {jobTrackingData.jobCompletionTime}
                                    </Text>
                                </View>

                                {/* Waiting Time/Status                         <View style={tw`flex-row items-center justify-between py-2`}>
                            <View style={tw`flex-row items-center gap-2`}>
                                <Ionicons
                                    name="hourglass-outline"
                                    size={18}
                                    color={tw.color('primary')}
                                />
                                <Text style={tw`text-sm text-paragraph-light`}>Waiting Time</Text>
                            </View>
                            <View style={tw`items-end`}>
                                <Text style={tw`text-sm font-semibold text-heading-light`}>
                                    {jobTrackingData.waitingTime}
                                </Text>
                                <Text style={tw`text-xs text-primary mt-0.5`}>
                                    {jobTrackingData.waitingStatus}
                                </Text>
                            </View>
                    </View>
*/}

                            </View>
                        </View>




                    </View>

                </ScrollView>

            </View>
            <Animated.View entering={FadeInDown.delay(1200).duration(1000)} style={tw`pb-8 absolute bottom-0 left-0 right-0 container`}>

                <LinearGradient
                    colors={['#ffffff00', '#ffffff']}
                    start={[0, 0]}
                    end={[0, 0.4]}
                    style={[tw`absolute bottom-0 left-0 w-[200%] h-[200%]`, {
                        pointerEvents: 'none',
                    }]}
                />
                <LinearGradient
                    colors={['#00000000', tw.color('black/70')!]}
                    start={[0, 0]}
                    end={[0, 1]}
                    style={[tw`absolute bottom-0 left-0 w-[200%] h-full`,
                    {
                        pointerEvents: 'none',
                    },
                    ]}
                />
                <SafeAreaView edges={['bottom']} style={tw`flex-1 gap-4 flex-row max-w-full`}>
                    <Button
                        text={
                            <View style={tw`flex-row gap-0.5 centered`}>
                                <Text style={tw`text-white text-center flex-1 font-semibold text-sm`}>
                                    Message
                                </Text>
                                <Ionicons name="send" size={20} color="white" />
                            </View>
                        }
                        style={tw`flex-1 min-w-max`}
                        pill
                        type="primary"
                        onPress={onMessage}
                    />

                    <Button
                        text={
                            <View style={tw`flex-row gap-0.5 centered`}>
                                <Text style={tw`text-center flex-1 font-semibold text-sm text-paragraph-light00 text-primary`}>
                                    Rate Provider
                                </Text>
                                <Ionicons name="star-outline" size={20} color={tw.color('primary')} />
                            </View>
                        }
                        style={tw`bg-page-ligt border-primary border-2 flex-1 min-w-max`}
                        pill
                        type="ghost"
                        onPress={handleRateProvider}
                    />
                </SafeAreaView>
            </Animated.View>

            <RatingsCard
                visible={showRatingCard || stsData?.current_state === STSState.COMPLETED}
                provider_id={provider_id}
                lead_id={leadId}
                onClose={() => {
                    setShowRatingCard(false)
                }} />
        </SafeAreaView >
    );
};

export default JobInProgress;



