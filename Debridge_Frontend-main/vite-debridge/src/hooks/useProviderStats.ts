import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { subDays, startOfMonth } from 'date-fns';
import { adminService } from '@/services/adminService';

interface AwardedLead {
  id: string;
  created_at: string;
  awarded_provider_id: string | null;
  status: string;
}

export const useProviderStats = (timeFrame: 'week' | 'month' | 'all', id: string, apiCompletedJobs?: number) => {
  const providerId = id;

  // Get all leads and filter for those awarded to this provider
  // Note: This is not ideal for large datasets, but no specific endpoint exists
  const { data: allLeadsResponse } = useQuery({
    queryKey: ['provider-leads', providerId],
    queryFn: () => adminService.getAllLeads({ limit: 999999 }), // Large limit to get all leads
  });

  const stats = useMemo(() => {
    if (!allLeadsResponse || !allLeadsResponse.data || !Array.isArray(allLeadsResponse.data.leads)) {
      return {
        totalLeads: 0,
        convertedLeads: 0,
        totalJobs: 0,
        jobsCompleted: 0,
        completionRate: 0,
        conversionRate: 0,
        avgResponseTime: 0,
      };
    }

    // Filter leads awarded to this provider
    let providerLeads: AwardedLead[] = allLeadsResponse.data.leads.filter(
      (lead: AwardedLead) => lead.awarded_provider_id === providerId
    );

    // Apply time frame filter
    if (timeFrame !== 'all') {
      const now = new Date();
      const startDate = timeFrame === 'week' ? subDays(now, 7) : startOfMonth(now);
      providerLeads = providerLeads.filter((lead: AwardedLead) => new Date(lead.created_at) >= startDate);
    }

    const totalLeads = providerLeads.length;
    // For a provider, all their awarded leads are "converted" (they won them)
    const convertedLeads = totalLeads;
    const totalJobs = totalLeads;
    const calculatedJobsCompleted = providerLeads.filter((lead: AwardedLead) => lead.status === 'completed').length;
    const completionRate = totalJobs > 0 ? (calculatedJobsCompleted / totalJobs) * 100 : 0;
    // Conversion rate doesn't make sense for provider stats - they only see awarded leads
    const conversionRate = 100; // All awarded leads are converted
    const responseTimes = [20]; // TODO: get response times from STS
    const avgResponseTime = responseTimes.length > 0 ? responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length : 0;

    // Discrepancy detection: compare calculated jobs with API provided completed_jobs
    const hasDiscrepancy = apiCompletedJobs !== undefined && apiCompletedJobs !== calculatedJobsCompleted;
    const discrepancyMessage = hasDiscrepancy
      ? `Calculated: ${calculatedJobsCompleted}, API: ${apiCompletedJobs}`
      : null;

    return {
      totalLeads,
      convertedLeads,
      totalJobs,
      jobsCompleted: calculatedJobsCompleted,
      completionRate,
      conversionRate,
      avgResponseTime,
      hasDiscrepancy,
      discrepancyMessage,
    };
  }, [allLeadsResponse, timeFrame, providerId, apiCompletedJobs]);

  return stats;
};
