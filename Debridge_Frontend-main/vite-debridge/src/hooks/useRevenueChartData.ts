import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';
import { dashboardQueryKeys } from '@/constants/dashboardQueryKeys';
import { aggregatePaymentsByMonth } from '@/lib/dashboardUtils';
import { ChartDataPoint } from '@/types/dashboard';

export const useRevenueChartData = () => {
  return useQuery({
    queryKey: dashboardQueryKeys.revenueChart(),
    queryFn: async (): Promise<ChartDataPoint[]> => {
      const payments = await adminService.getPayments();
      return aggregatePaymentsByMonth(payments, 12);
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
    retry: 3,
  });
};