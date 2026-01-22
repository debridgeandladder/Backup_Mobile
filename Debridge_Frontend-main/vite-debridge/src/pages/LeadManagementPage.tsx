import React, { useState } from 'react';
import { useLeads, useLeadStats } from '@/hooks/useLeads';
import { useServiceTags } from '@/hooks/useServiceTags';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell, StatusChip, LoadingLogo, PageHeader, SummaryCard, PaginationControl } from '@/components/ui';
import { LeadManagementHeader, LeadActionsDropdown } from '@/components/general';
import { formatDate, truncateText, getLeadDescriptionText, getLeadImages } from '@/lib/utils';
import { ITEMS_PER_PAGE } from '@/constants';
import { LeadFilters } from '@/types';

export const LeadManagementPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<LeadFilters>({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(ITEMS_PER_PAGE);

  const { leads, pagination, isLoading, error } = useLeads({
    page,
    limit,
    searchQuery: searchTerm,
    ...filters,
  });

  // Fetch summary stats using useLeadStats
  const { data: statsData } = useLeadStats();

  const total = statsData?.total || 0;
  const completed = statsData?.completed || 0;
  const active = statsData?.active || 0;

  const { data: serviceTagsData } = useServiceTags();
  const serviceTags = serviceTagsData || [];

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Lead Management"
        description="Review and manage service requests and project leads"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <SummaryCard
          title="Total Leads"
          count={total}
          icon={<div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">L</div>}
          color="bg-transparent text-blue-600"
          borderColor="border-blue-200"
          textColor="text-blue-600"
        />
        <SummaryCard
          title="Completed Leads"
          count={completed}
          icon={<div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">C</div>}
          color="bg-transparent text-green-600"
          borderColor="border-green-200"
          textColor="text-green-600"
        />
        <SummaryCard
          title="Active Leads"
          count={active}
          icon={<div className="h-8 w-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">A</div>}
          color="bg-transparent text-orange-600"
          borderColor="border-orange-200"
          textColor="text-orange-600"
        />
      </div>

      {/* Filters and Table */}
      <LeadManagementHeader
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={filters}
        onFiltersChange={(newFilters) => setFilters(newFilters)}
        serviceTags={serviceTags}
      />

      {/* Leads Table */}
      <div className="card">
        {error ? (
          <div className="p-8 text-center text-error">Error loading leads: {error.message}</div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>Requester</TableHead>
                <TableHead>Town</TableHead>
                <TableHead>Service Tag</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7}>
                    <LoadingLogo />
                  </TableCell>
                </TableRow>
              ) : leads.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-text-sub-light dark:text-text-sub-dark">
                    No leads found
                  </TableCell>
                </TableRow>
              ) : (
                leads.map((lead) => {
                  const descriptionText = getLeadDescriptionText(lead.description);
                  const images = getLeadImages(lead.description);
                  return (
                    <TableRow key={lead.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium text-text-paragraph-light dark:text-text-paragraph-dark">
                            {truncateText(descriptionText, 50)}
                          </p>
                          {images.length > 0 && (
                            <p className="text-xs text-text-sub-light dark:text-text-sub-dark mt-1">
                              {images.length} image{images.length > 1 ? 's' : ''} attached
                            </p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-text-paragraph-light dark:text-text-paragraph-dark">
                        {lead.service_user?.full_name || 'Unknown'}
                      </TableCell>
                      <TableCell className="text-text-sub-light dark:text-text-sub-dark">
                        {lead.location?.town}
                      </TableCell>
                      <TableCell className="text-text-sub-light dark:text-text-sub-dark">
                        {lead.service_tag?.name || 'N/A'}
                      </TableCell>
                      <TableCell>
                        <StatusChip status={lead.status} />
                      </TableCell>
                      <TableCell className="text-text-sub-light dark:text-text-sub-dark">
                        {formatDate(lead.created_at)}
                      </TableCell>
                      <TableCell>
                        <LeadActionsDropdown
                          leadId={lead.id}
                          title={truncateText(descriptionText, 30)}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Pagination */}
      <PaginationControl
        pagination={pagination || null}
        currentCount={leads.length}
        currentPage={page}
        currentLimit={limit}
        onPageChange={setPage}
        onLimitChange={handleLimitChange}
      />
    </div>
  );
};

export default LeadManagementPage;
