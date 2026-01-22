import tw from '@/libs/twrnc';
import { usePublicProviderQuery } from '@/modules/profile/hooks/usePublicProvider';
import React from 'react';
import { Text, View } from 'react-native';
import Field from './field';
import { useDashboardStats } from '@/hooks/useDashboardStats';

interface JobCompletionProfileProps {
    providerId: string;
}

const JobCompletionProfile: React.FC<JobCompletionProfileProps> = ({
    providerId,
}) => {
    const { data: provider, isLoading, error } = usePublicProviderQuery(providerId);
    const stats = useDashboardStats('all',providerId);

    if (isLoading) {
        return (
            <View style={tw`container py-4`}>
                <Text style={tw`text-center text-paragraph-light`}>Loading...</Text>
            </View>
        );
    }

    if (error || !provider) {
        return (
            <View style={tw`container py-4`}>
                <Text style={tw`text-center text-error`}>Failed to load data</Text>
            </View>
        );
    }

    return (
        <View style={tw`container py-4 border-b-[0.5px] border-b-soft-light`}>

            <Field
                name="Total Jobs Completed"
                value={stats.jobsCompleted.toString()}
            />
            <Field
                name="Completion Rate"
                value={`${stats.completionRate.toFixed(1)}%`}
                bold
            />
            <Field
                name="Avg. Response time"
                value={`${Math.round(stats.avgResponseTime / 60000)} mins`}
            />
        </View>
    );
};

export default JobCompletionProfile;
