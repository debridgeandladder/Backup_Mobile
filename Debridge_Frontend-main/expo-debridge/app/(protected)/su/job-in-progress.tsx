import React, { useEffect } from 'react';
import { BackHandler, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useActiveUserLeads } from '@/modules/service-requests/hooks';
import { JobInProgress } from '@/modules/service-requests/components';
import { useDropActiveLead } from '@/store/active-lead-store';
import { PAGES } from '@/consts/pages';

export default function JobInProgressPage() {
    const router = useRouter();
    const { data: activeLeads } = useActiveUserLeads();
    const activeLead = activeLeads?.at(0);

    // Hide active lead card while on this page
    useDropActiveLead();

    // Handle back button
    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            router.back();
            return true;
        });

        return () => backHandler.remove();
    }, [router]);

    // If no active lead with awarded provider, redirect to home
    useEffect(() => {
        if (!activeLead?.awarded_provider_id) {
            router.replace(PAGES.HOME);
        }
    }, [activeLead?.awarded_provider_id, router]);

    // If no active lead or no awarded provider, don't show the page
    if (!activeLead?.awarded_provider_id) {
        return <View />;
    }

    return (
        <JobInProgress
            provider_id={activeLead.awarded_provider_id}
            leadId={activeLead.id}
        />
    );
}

