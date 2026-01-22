import { useEffect, useRef } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { useActiveUserLeads } from './provider-lead-hooks';

/**
 * Hook that checks if the active lead has an awarded provider
 * and navigates to the job-in-progress page if not already on it
 */
export const useLeadAwarded = () => {
    const router = useRouter();
    const segments = useSegments();
    const { data: activeLeads } = useActiveUserLeads();
    const activeLead = activeLeads?.at(0);

    // Use ref to track if we've already navigated to prevent duplicate navigation
    const hasNavigatedRef = useRef(false);

    useEffect(() => {
        // Check if we're already on the job-in-progress page
        const isOnJobProgressPage = segments.some(seg => seg === 'job-in-progress');

        // Reset navigation flag if we're on the job-in-progress page
        if (isOnJobProgressPage) {
            hasNavigatedRef.current = false;
            return;
        }

        // If lead has awarded provider and we're not on the job-in-progress page, navigate
        if (activeLead?.awarded_provider_id && !isOnJobProgressPage && !hasNavigatedRef.current) {
            hasNavigatedRef.current = true;
            router.replace(`/su/job-in-progress`);
        }

    }, [activeLead?.awarded_provider_id]); // ✅ Only depend on awarded_provider_id
};

