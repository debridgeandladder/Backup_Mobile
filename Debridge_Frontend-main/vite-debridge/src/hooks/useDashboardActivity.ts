import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';
import { dashboardQueryKeys } from '@/constants/dashboardQueryKeys';
import { transformAuditLogsToActivities } from '@/lib/dashboardUtils';
import { Activity } from '@/types/dashboard';
import { useAuthStore } from '@/store/authStore';

export const useDashboardActivity = () => {
  const user = useAuthStore(s => s.user);

  return useQuery({
    queryKey: dashboardQueryKeys.activity(),
    queryFn: async (): Promise<Activity[]> => {
      // Note: getAuditLogs requires a userId. For dashboard activity feed,
      // we would ideally need a global/system audit logs endpoint.
      // For now, we'll try to get logs for the current admin user,
      // but this may not provide meaningful activity data.

      if (!user?.id) {
        return [];
      }

      try {
        const response = await adminService.getAuditLogs(user.id, 1, 10);
        return transformAuditLogsToActivities(response.logs);
      } catch (error) {
        // If audit logs fail, return empty array
        console.warn('Failed to fetch audit logs for activity feed:', error);
        return [];
      }
    },
    staleTime: 30 * 1000, // 30 seconds - activity feed should be relatively fresh
    retry: 2,
    enabled: !!user?.id, // Only run if we have a user ID
  });
};