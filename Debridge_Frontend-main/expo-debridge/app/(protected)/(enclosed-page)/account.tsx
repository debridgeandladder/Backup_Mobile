import ServiceTagSelector from '@/components/service-tag-selector';
import { EnclosedLayout } from '@/components/enclosed-layout';
import tw from '@/libs/twrnc';
import { useUserRole } from '@/modules/auth/hooks/use-user-role';
import { UserRole } from '@/modules/auth/types/user';
import { AccountDetailsProfile } from '@/modules/profile';
import { useProviderServiceTags } from '@/modules/profile/hooks/useServiceTags';
import { useUserStore } from '@/store/user-store';
import React from 'react';
import { ScrollView } from 'react-native';
import { usePrimaryColor } from '@/hooks/useThemeStyles';

const AccountPage = () => {

    const profile = useUserStore(s => s.profile);
    const userRole = useUserRole();
    const isServiceProvider = userRole === UserRole.SERVICE_PROVIDER;
    const userRoleFormatted = (userRole?.replace("_", " ") || '')
    const bio = String(profile?.bio || (" This is a " + userRoleFormatted + " account"));

    const sTags = useProviderServiceTags(profile?.id)
    const isVerified = isServiceProvider && profile?.is_active && profile?.phoneverified && profile.emailverified && profile?.kyc_verified
    console.log("STAGS ", sTags.data?.at(0)?.name)
    const service = sTags.data?.at(0)?.name || (isServiceProvider ? 'Not set' : profile?.email)

    const [showTagSheet, setShowTagSheet] = React.useState(false);
    const primary = usePrimaryColor();

    return (
        <EnclosedLayout heading="Account">
            <ScrollView style={tw`flex-1 bg-page-light`} contentContainerStyle={tw`flex-grow gap-3 py-3`}>
                <AccountDetailsProfile onOccupationPress={() => setShowTagSheet(true)} />
            </ScrollView>
            <ServiceTagSelector visible={showTagSheet} onClose={() => setShowTagSheet(false)} />
        </EnclosedLayout>
    );
};

export default AccountPage;
