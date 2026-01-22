import React, { useState } from 'react';
import { useAllProviders } from '@/hooks/';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell, StatusChip, LoadingLogo, Avatar, PageHeader, PaginationControl } from '@/components/ui';
import { ManagementHeader, UserActionsDropdown } from '@/components/general';

import { formatDate } from '@/lib/utils';
import { ITEMS_PER_PAGE } from '@/constants';

export const ServiceProvidersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{
    status?: string;
    emailVerified?: boolean;
    phoneVerified?: boolean;
  }>({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(ITEMS_PER_PAGE);

  const { data, isLoading, error } = useAllProviders({
    page,
    limit,
    searchQuery: searchTerm,
  });

  const providers = data?.providers || [];
  const pagination = data?.pagination;


  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const getNameParts = (fullName: string) => {
    const parts = fullName.trim().split(' ');
    const firstname = parts[0] || '';
    const lastname = parts.slice(1).join(' ') || '';
    return { firstname, lastname };
  };

  /**
   * Converts rating percentage (0-100) to a 5-star scale (0-5)
   * This represents the provider's overall rating based on completed jobs
   */
  const getRating = (ratingPercentage: string) => {
    const percentage = parseFloat(ratingPercentage) || 0;
    return (percentage / 20).toFixed(1); // Assuming 0-100 to 0-5
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
       <PageHeader
         title="Service Providers"
         description="Manage service provider accounts and their performance"
         back="/users"
       />

      {/* Filters and Table */}
      <ManagementHeader
        totalUsers={pagination?.total || 0}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={filters}
        onFiltersChange={setFilters}
        onAddUser={() => console.log('Add provider')}
      //title="Service Providers"
      />
      {/* Providers Table */}
      <div className="card">
        {error ? (
          <div className="p-8 text-center text-error">Error loading providers</div>
        ) : (
          <Table>
             <TableHeader>
               <TableRow>
                 <TableHead>Provider</TableHead>
                 <TableHead>KYC Status</TableHead>
                 <TableHead>Service</TableHead>
                 <TableHead>Status</TableHead>
                 <TableHead>Ratings</TableHead>
                 <TableHead>Date Joined</TableHead>
                 <TableHead>{' '}</TableHead>
               </TableRow>
             </TableHeader>
            <TableBody>
               {isLoading ? (
                 <TableRow>
                   <TableCell colSpan={7}>
                     <LoadingLogo />
                   </TableCell>
                 </TableRow>
               ) : (
                providers.map((provider) => (
                  <TableRow key={provider.user_id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar
                          {...getNameParts(provider.user.full_name)}
                          photoUrl={provider.user.profile_image_url}
                          size="md"
                        />
                        <div>
                          <p className="font-medium text-text-paragraph-light dark:text-text-paragraph-dark">
                            {provider.user.full_name}
                          </p>
                          <p className="text-sm text-text-sub-light dark:text-text-sub-dark">
                            {provider.user.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusChip status={provider.isverified ? 'verified' : 'pending'} />
                    </TableCell>
                    <TableCell>
                      <StatusChip status={provider.service_tags[0]?.service_tag.name || 'N/A'} />
                    </TableCell>
                    <TableCell>
                      <StatusChip status={provider.user.is_active ? 'active' : 'inactive'} />
                    </TableCell>
                     <TableCell className="text-left">
                       <span className="text-sm">⭐ {getRating(provider.rating_percentage)}</span>
                     </TableCell>
                     <TableCell className="text-text-sub-light dark:text-text-sub-dark">
                       {formatDate(provider.created_at!)}
                     </TableCell>
                    <TableCell>
                      <UserActionsDropdown
                        user_id={provider.user_id} 
                        name={provider.user.full_name} 
                        active={provider.user.is_active} 
                        isAdmin={false}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Pagination */}
      <PaginationControl
        currentCount={providers.length}
        pagination={pagination}
        currentPage={page}
        currentLimit={limit}
        onPageChange={setPage}
        onLimitChange={handleLimitChange}
        limitOptions={[20, 50, 100]}
      />


    </div>
  );
};

export default ServiceProvidersPage;
