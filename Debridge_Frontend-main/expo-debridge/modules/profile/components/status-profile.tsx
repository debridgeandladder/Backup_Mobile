import tw from '@/libs/twrnc';
import { usePublicProviderQuery } from '@/modules/profile/hooks/usePublicProvider';
import React from 'react';
import { Text, View } from 'react-native';
import Field from './field';
import { usePrimaryColor } from '@/hooks/useThemeStyles';
import { differenceInDays, format, formatISO } from 'date-fns';

interface StatusProfileProps {
    providerId: string;
}

const StatusProfile: React.FC<StatusProfileProps> = ({
    providerId,
}) => {
    const { data: provider, isLoading, error } = usePublicProviderQuery(providerId);
    const primary = usePrimaryColor();

    const today = new Date();

    const daysAgo = differenceInDays(today, new Date(provider?.created_at));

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
        <View style={tw`container py-4`}>
            <Field
                name="Status"
                bold
                icon={provider.is_online ? 'disc' : 'moon'}
                valueStyle={tw.style(
                    provider.is_online ? `text-${primary}` : 'text-paragraph-light/50'
                )}
                iconColor={tw.color(provider.is_online ? `${primary}` : 'soft-light')}
                value={provider.is_online ? 'active' : 'away'}
            />
            <Field
                name="Provider Validity"
                value="NO KYC"
                icon="checkmark-circle"
                iconColor={tw.color('success')}
            />
            <Field
                name="Verified By"
                value="BridgeX"
                icon="checkmark-circle"
                iconColor={tw.color('success')}
            />
            <Field
                name="Joined"
                value={daysAgo + " day(s) ago"}
            />
        </View>
    );
};

export default StatusProfile;
