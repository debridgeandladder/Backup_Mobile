import { SwipeableTabs } from '@/components';
import ServiceTagSelector from '@/components/service-tag-selector';
import { EnclosedLayout } from '@/components/enclosed-layout';
import tw from '@/libs/twrnc';
import { useUserRole } from '@/modules/auth/hooks/use-user-role';
import { UserRole } from '@/modules/auth/types/user';
import {
    AccountDetailsProfile,
    FeedbackProfile,
    JobCompletionProfile,
    RequestsProfile,
    StatsProfile,
    StatusProfile
} from '@/modules/profile';
import { useProviderServiceTags } from '@/modules/profile/hooks/useServiceTags';
import { ProfileCard } from '@/modules/service-requests/components';
import { useUserStore } from '@/store/user-store';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { usePrimaryColor } from '@/hooks/useThemeStyles';
import { useProviderScore } from '@/modules/ratings/hooks';
import { router } from 'expo-router';
import { PAGES } from '@/consts/pages';

const DashboardPage = () => {

    const profile = useUserStore(s => s.profile);
    const userRole = useUserRole();
    const isServiceProvider = userRole === UserRole.SERVICE_PROVIDER;
    const userRoleFormatted = (userRole?.replace("_", " ") || '')
    const bio = String(profile?.bio || (" This is a " + userRoleFormatted + " account"));

    const sTags = useProviderServiceTags(profile?.id)
    const isVerified = isServiceProvider && profile?.is_active && profile?.phoneverified && profile.emailverified && profile?.kyc_verified
    const service = sTags.data?.at(0)?.name || (isServiceProvider ? 'Not set' : profile?.email)

    const [showTagSheet, setShowTagSheet] = React.useState(false);
    const primary = usePrimaryColor();
    const { data: ratingScoreData } = useProviderScore(isServiceProvider ? profile?.id! : '')

    const tabs = [
        {
            key: 'info',
            title: 'Info',
            content: (
                <View style={tw`p-4`}>
                    {isServiceProvider ? (
                        <>
                            <JobCompletionProfile providerId={profile?.id || ''} />
                            <StatusProfile providerId={profile?.id || ''} />
                            <StatsProfile providerId={profile?.id || ''} />
                        </>
                    ) : (
                        <>
                            <RequestsProfile userId={profile?.id || ''} />
                        </>
                    )}
                </View>
            ),
        },
        isServiceProvider && {
            key: 'feedback',
            title: 'Feedback',
            content: (
                <View style={tw`px-4`}>
                    <FeedbackProfile providerId={profile?.id!} />
                </View>
            ),
        },
    ].filter(Boolean);

    return (
        <EnclosedLayout heading="Dashboard">
            <ScrollView style={tw`flex-1 bg-page-light`} contentContainerStyle={tw`flex-grow gap-3 py-3`}>
                <ProfileCard
                    bio={bio}
                    fullName={profile?.full_name}
                    isverified={isVerified}
                    service={service}
                    rating={isServiceProvider && ratingScoreData?.rating_percentage}
                    profile_image_url={profile?.profile_image_url}
                    handleEdit={() => router.push(PAGES.SETTINGS)}
                />
                <SwipeableTabs tabs={tabs} />
            </ScrollView>
            <ServiceTagSelector visible={showTagSheet} onClose={() => setShowTagSheet(false)} />
        </EnclosedLayout>
    );
};

export default DashboardPage;
