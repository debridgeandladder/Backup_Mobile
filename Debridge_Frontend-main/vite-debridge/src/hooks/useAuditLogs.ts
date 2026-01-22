import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';
import { AuditAction } from '@/types';
import { useMemo } from 'react';

interface UseAuditLogsParams {
  userId: string;
  page: number;
  limit: number;
  actionFilter?: AuditAction;
}

export function useAuditLogs({
  userId,
  page,
  limit,
  actionFilter
}: UseAuditLogsParams) {
  const query = useQuery({
    queryKey: ['admin', 'audit-logs', userId, { page, limit, actionFilter }],
    queryFn: () => adminService.getAuditLogs(userId, page, limit),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!userId,
  });

  // Client-side filtering for action type
  const filteredLogs = useMemo(() => {
    if (!query.data?.logs) return [];
    if (!actionFilter) return query.data.logs;
    return query.data.logs.filter(log => log.action === actionFilter);
  }, [query.data?.logs, actionFilter]);

  // Update pagination based on filtered results
  const filteredPagination = useMemo(() => {
    if (!actionFilter) return query.data?.pagination;
    const total = filteredLogs.length;
    return {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }, [filteredLogs, actionFilter, page, limit, query.data?.pagination]);

  return {
    ...query,
    data: query.data ? {
      ...query.data,
      logs: filteredLogs,
      pagination: filteredPagination || query.data.pagination,
    } : undefined,
  };
}