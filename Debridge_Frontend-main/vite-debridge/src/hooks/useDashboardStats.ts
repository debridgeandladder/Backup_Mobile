import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';
import { useLeadStats } from '@/hooks/useLeads';
import { DashboardStats, Payment } from '@/types';
import { calculateRevenueFromPayments } from '@/lib/dashboardUtils';

export const useDashboardStats = () => {
  // Fetch payments
  const paymentsQuery = useQuery<Payment[]>({
    queryKey: ['payments', 'all'],
    queryFn: () => adminService.getPayments(),
    staleTime: 2 * 60 * 1000, // 2 minutes
    retry: 3,
  });

  // Fetch user count (limit: 1 to get pagination total)
  const usersQuery = useQuery({
    queryKey: ['users', 'count'],
    queryFn: () => adminService.getUsers({ limit: 1 }),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
  });

  // Fetch provider count (limit: 1 to get pagination total)
  const providersQuery = useQuery({
    queryKey: ['providers', 'count'],
    queryFn: () => adminService.getAllProviders({ limit: 1 }),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
  });

  // Fetch lead stats
  const leadStatsQuery = useLeadStats();

  // Calculate loading and error states
  const isLoading = paymentsQuery.isLoading || usersQuery.isLoading || providersQuery.isLoading || leadStatsQuery.isLoading;
  const isError = paymentsQuery.isError || usersQuery.isError || providersQuery.isError || leadStatsQuery.isError;

  // Combine data
  const stats: DashboardStats | undefined = isLoading || isError ? undefined : {
    totalUsers: usersQuery.data?.data.pagination.total || 0,
    totalLeads: leadStatsQuery.data?.total || 0,
    activeProviders: providersQuery.data?.data.pagination.total || 0,
    totalTransactions: paymentsQuery.data?.filter((p) => p.status === 'completed').length || 0,
    revenueToday: calculateRevenueFromPayments(paymentsQuery.data || []).today,
    revenueWeek: calculateRevenueFromPayments(paymentsQuery.data || []).week,
    revenueMonth: calculateRevenueFromPayments(paymentsQuery.data || []).month,
  };

  return {
    stats,
    isLoading,
    isError,
    error: paymentsQuery.error || usersQuery.error || providersQuery.error || leadStatsQuery.error,
  };
};