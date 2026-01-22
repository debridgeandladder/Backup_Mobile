import React, { useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import tw from '@/libs/twrnc';
import { useLocalSearchParams } from 'expo-router';
import { TimelineItem } from '@/modules/sts/components/job-timeline-item';
import { Ionicons } from '@expo/vector-icons';
import { useDynamcicColors } from '@/hooks/useThemeStyles';
import { useChatByLead } from '@/modules/chat/hooks/useChatQueries';
import { useCreateSTSMutation, useSTSByChatRoom } from '@/modules/chat/hooks';
import { STSState } from '@/modules/chat/types/sts';
import { useUserStore } from '@/store';
import { format, isToday } from 'date-fns';
import { STSMessage } from '@/modules/chat/components/sts-message';
import { useLead } from '@/modules/service-requests/hooks';
import { usePublicProviderQuery } from '@/modules/profile/hooks/usePublicProvider';

export default function STSpage() {
    const { primary, heading } = useDynamcicColors()
    const { id } = useLocalSearchParams<{ id: string }>();
    const profile = useUserStore(s => s.profile);
    const { data: lead } = useLead(id!);
    const room_id = useChatByLead(lead?.id!, lead?.awarded_provider_id!).data?.room_id;

    const createSTSMutation = useCreateSTSMutation();
    const { data: stsData, isLoading: isSTSDataLoading } = useSTSByChatRoom(room_id!);
    const { data: providerData } = usePublicProviderQuery(lead?.awarded_provider_id!, !!lead?.awarded_provider_id);

    // Create STS if it doesn't exist
    useEffect(() => {
        if (Boolean(stsData || isSTSDataLoading || createSTSMutation.isPending)
            ||
            !Boolean(id && room_id && profile?.id)) return;
        createSTSMutation.mutate({
            lead_id: id as string,
            chat_room_id: room_id as string,
            service_user_id: profile?.id as string,
            service_provider_id: profile?.id as string, // Assuming same user for now
        });
    }, [
        id,
        room_id,
        stsData?.id,
        profile?.id,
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

    // Real timeline data from STS
    const providerName = providerData?.user?.full_name || 'Provider';

    const timelineData = [
        {
            title: 'Provider Selected',
            description: stsData?.current_state && stsData.current_state !== STSState.INITIATED
                ? `${providerName} selected for the job`
                : 'Provider not selected for the job',
            date: stsData?.initiated_at ? format(new Date(stsData.initiated_at), 'MMM dd, yyyy') : 'Not yet',
            time: formatDateTime(stsData?.initiated_at),
            icon: 'search' as const,
        },
        {
            title: 'Provider Arrived',
            description: stsData?.current_state === STSState.ONSITE || stsData?.current_state === STSState.COMPLETED
                ? `${providerName} arrived at the job location`
                : 'Provider has not arrived at the job location',
            date: stsData?.onsite_at ? format(new Date(stsData.onsite_at), 'MMM dd, yyyy') : 'Not yet',
            time: formatDateTime(stsData?.onsite_at),
            icon: 'location' as const,
        },
        {
            title: 'Job Completed',
            description: stsData?.current_state === STSState.COMPLETED
                ? 'The job has been completed successfully'
                : 'The job has not been completed',
            date: stsData?.completed_at ? format(new Date(stsData.completed_at), 'MMM dd, yyyy') : 'Not yet',
            time: formatDateTime(stsData?.completed_at),
            icon: 'checkmark-done-circle' as const,
            isLast: true,
        },
    ];

    return (
        <ScrollView
            contentContainerStyle={tw`bg-${primary}/5 container min-h-full`}
            showsVerticalScrollIndicator={false}
        >

            <View style={tw`bg-white rounded-3xl p-6 mt-6`}>
                {/* Timeline */}
                <View style={tw`mt-4`}>
                    {timelineData.map((item, index) => (
                        <TimelineItem
                            key={index}
                            title={item.title}
                            description={item.description}
                            date={item.date}
                            time={item.time}
                            icon={item.icon}
                            isLast={item.isLast || index === timelineData.length - 1}
                        />
                    ))}
                </View>

                {/* Summary Card */}
                <View style={tw`mt-6 p-4 bg-${primary}/5 rounded-2xl border border-${primary}/20`}>
                    <View style={tw`flex-row items-center gap-2 mb-2`}>
                        <Ionicons
                            name="information-circle"
                            size={20}
                            color={tw.color(`${primary}`)}
                        />
                        <Text style={tw`font-semibold text-base text-${heading}-light`}>
                            Job Summary
                        </Text>
                    </View>
                    <View style={tw`gap-2 mt-2`}>
                        <View style={tw`flex-row justify-between`}>
                            <Text style={tw`text-sm text-paragraph-light`}>Current Status</Text>
                            <View style={tw`flex-row items-center gap-1`}>
                                <View style={tw`w-2 h-2 rounded-full bg-${primary}`} />
                                <Text style={tw`text-sm font-semibold text-${primary}`}>
                                    {stsData?.current_state === STSState.COMPLETED ? 'Completed' :
                                        stsData?.current_state === STSState.ONSITE ? 'In Progress' :
                                            stsData?.current_state === STSState.INITIATED ? 'Started' : 'Pending'}
                                </Text>
                            </View>
                        </View>
                        {stsData?.initiated_at && stsData?.completed_at && (
                            <View style={tw`flex-row justify-between`}>
                                <Text style={tw`text-sm text-paragraph-light`}>Total Duration</Text>
                                <Text style={tw`text-sm font-semibold text-${heading}-light`}>
                                    {Math.round((new Date(stsData.completed_at).getTime() - new Date(stsData.initiated_at).getTime()) / (1000 * 60))} minutes
                                </Text>
                            </View>
                        )}
                    </View>
                </View>
            </View>
            <STSMessage leadId={id!} stsData={stsData} />
        </ScrollView >
    );
}

