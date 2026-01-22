import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuditLogs } from '@/hooks/useAuditLogs';
import { AuditAction } from '@/types';
import { LoadingLogo, PaginationControl, Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui';
import { PageHeader } from '@/components/ui';
import { ActiveLogDetails } from '@/components/general/ActiveLogDetails';
import { generateActivityDescription, formatDate } from '@/lib/utils';
import { ITEMS_PER_PAGE } from '@/constants';

const ACTION_OPTIONS: { value: AuditAction | ''; label: string }[] = [
  { value: '', label: 'All Actions' },
  { value: 'authentication', label: 'Authentication' },
  { value: 'authorization', label: 'Authorization' },
  { value: 'lead_modification', label: 'Lead Modification' },
  { value: 'user_profile_change', label: 'Profile Change' },
  { value: 'update', label: 'Update' },
  { value: 'delete', label: 'Delete' },
  { value: 'access', label: 'Access' },
  { value: 'payment_initiated', label: 'Payment' },
  { value: 'kyc_submitted', label: 'KYC' },
  { value: 'account_deactivated', label: 'Account Deactivation' },
];

export function UserAuditLogsPage() {
  const { userId } = useParams<{ userId: string }>();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(ITEMS_PER_PAGE);
  const [actionFilter, setActionFilter] = useState<AuditAction | ''>('');
  const [selectedLogId, setSelectedLogId] = useState<string | null>(null);

  const { data, isLoading } = useAuditLogs({
    userId: userId!,
    page,
    limit,
    actionFilter: actionFilter || undefined,
  });

  const selectedLog = data?.logs.find(log => log.id === selectedLogId);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    setSelectedLogId(null);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  };

  const handleFilterChange = (action: AuditAction | '') => {
    setActionFilter(action);
    setPage(1);
    setSelectedLogId(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Logs"
        description={`View audit logs and activity history`}
        back="back"
      />

      {/* Filter Dropdown */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-text-heading-dark mb-2">
          Filter by Action
        </label>
        <select
          value={actionFilter}
          onChange={(e) => handleFilterChange(e.target.value as AuditAction | '')}
          className="w-full md:w-64 px-3 py-2 border border-border-light rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          {ACTION_OPTIONS.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Logs Table */}
        <div className="lg:col-span-2">
          <div className="card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Action</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={3}>
                      <LoadingLogo />
                    </TableCell>
                  </TableRow>
                ) : data?.logs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center py-8 text-text-paragraph-light">
                      No audit logs found
                    </TableCell>
                  </TableRow>
                ) : (
                  data?.logs.map((log) => (
                    <TableRow
                      key={log.id}
                      onClick={() => setSelectedLogId(log.id)}
                      className={`cursor-pointer transition-colors
                        ${selectedLogId === log.id
                          ? 'bg-primary-light'
                          : 'hover:bg-background-alt'
                        }`}
                    >
                      <TableCell>
                        <span className="inline-block px-2 py-1 text-xs rounded-full bg-background-alt text-text-paragraph-light">
                          {log.action}
                        </span>
                      </TableCell>
                      <TableCell className="text-sm text-text-heading-dark">
                        {generateActivityDescription(log)}
                      </TableCell>
                      <TableCell className="text-sm text-text-paragraph-light">
                        {formatDate(log.created_at)}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Right: Active Log Details */}
        {selectedLog && (
          <div className="lg:col-span-1">
            <ActiveLogDetails log={selectedLog} />
          </div>
        )}
      </div>

      {/* Pagination */}
      <PaginationControl
        pagination={data?.pagination || null}
        currentCount={data?.logs.length || 0}
        currentPage={page}
        currentLimit={limit}
        onPageChange={handlePageChange}
        onLimitChange={handleLimitChange}
      />
    </div>
  );
} 
