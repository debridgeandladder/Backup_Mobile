import { useMemo } from 'react';
import { subDays, startOfMonth } from 'date-fns';
import { usePurchasedLeads } from '@/modules/service-requests/hooks/provider-lead-hooks';
import { useProfileQuery } from '@/modules/auth/hooks/useAuthApi';
import { useUserStore } from '@/store';

export const useDashboardStats = (timeFrame: 'week' | 'month' | 'all', id = '') => {
  const profile = useUserStore(s => s.profile);
  const providerId = id || profile?.id!;

  const { data: leads } = usePurchasedLeads({ limit: 9999999, id: providerId });

  const stats = useMemo(() => {
    if (!leads || !profile) {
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

    let filteredLeads = leads;

    if (timeFrame !== 'all') {
      const now = new Date();
      const startDate = timeFrame === 'week' ? subDays(now, 7) : startOfMonth(now);
      filteredLeads = leads.filter(lead => new Date(lead.created_at) >= startDate);
    }

    const totalLeads = filteredLeads.length;
    const convertedLeads = filteredLeads.filter(lead => lead.awarded_provider_id !== null).length;
    const totalJobs = convertedLeads;
    const jobsCompleted = filteredLeads.filter(lead => lead.awarded_provider_id === providerId && lead.status === 'completed').length;
    const completionRate = totalJobs > 0 ? (jobsCompleted / totalJobs) * 100 : 0;
    const conversionRate = totalLeads > 0 ? (convertedLeads / totalLeads) * 100 : 0;

    const responseTimes = [20];//TODO: get response times from STS
    const avgResponseTime = responseTimes.length > 0 ? responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length : 0;

    return {
      totalLeads,
      convertedLeads,
      totalJobs,
      jobsCompleted,
      completionRate,
      conversionRate,
      avgResponseTime,
    };
  }, [leads, profile, timeFrame]);

  return stats;
};

export const useProviderDashboardStats = useDashboardStats
