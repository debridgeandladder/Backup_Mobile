import React, { useState, useEffect } from 'react';
import { Plus, Wrench, User, Shield } from 'lucide-react';
import {
  useAllProviders,
  useUsers, useAllServiceUsers, useAllUsersCount } from '@/hooks/useUsers';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell, StatusChip, RoleBadge, LoadingLogo, Avatar, PageHeader, SummaryCard, PaginationControl } from '@/components/ui';
import { AddUserModal, ManagementHeader, UserActionsDropdown } from '@/components/general';
import { formatDate } from '@/lib/utils';
import { ITEMS_PER_PAGE, ROUTES, USER_ROLES } from '@/constants';

import { useSearchParams, useNavigate } from 'react-router-dom';
import { UserRole } from '@/types';

export const UserManagementPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{
    role?: string;
    status?: string;
    verifiedOnly?: boolean;
  }>({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(ITEMS_PER_PAGE);

  // Set initial role filter from URL params (for admins page)
  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam && !filters.role) {
      setFilters(prev => ({ ...prev, role: roleParam }));
    }
  }, [searchParams, filters.role]);

  const { users, pagination, isLoading, error } = useUsers({
    page,
    limit,
    role: filters.role as UserRole,
    isActive: filters.status === 'active' ? true : filters.status === 'inactive' ? false : undefined,
    emailVerified: filters.verifiedOnly,
    phoneVerified: filters.verifiedOnly,
    searchQuery: searchTerm,
  });

  const { data: providersData } = useAllProviders({ limit: 1 });
  const { data: serviceUsersData } = useAllServiceUsers({ limit: 1 });
  // Fetch total users count for admin calculation
  const { total: totalUsersCount } = useAllUsersCount({ limit: 1 });

  const providersCount = providersData?.pagination?.total || 0;
  const serviceUsersCount = serviceUsersData?.pagination?.total || 0;
  // Compute admin count
  const adminsCount = Math.max(0, totalUsersCount - providersCount - serviceUsersCount);

  const filteredUsers = users.filter((user) => {
    const matchesSearch = searchTerm === '' ||
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });



  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  };

  const getNameParts = (fullName: string) => {
    const parts = fullName.trim().split(' ');
    const firstname = parts[0] || '';
    const lastname = parts.slice(1).join(' ') || '';
    return { firstname, lastname };
  };

  const handleRowClick = (user: { id: string }) => {
    navigate(ROUTES.USER_DETAIL(user.id));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="All Users"
        description="Manage user accounts, roles, and verification"
        action={{
          label: 'Add User',
          onClick: () => setShowAddUserModal(true),
          icon: <Plus className="h-4 w-4" />,
        }}
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <SummaryCard
          title="Service Providers"
          count={providersCount}
          icon={<Wrench className="h-8 w-8" />}
          route={ROUTES.SERVICE_PROVIDERS}
          color="bg-transparent text-secondary"
          borderColor="border-secondary"
          textColor="text-secondary"
        />
        <SummaryCard
          title="Service Users"
          count={serviceUsersCount}
          icon={<User className="h-8 w-8" />}
          onClick={() => setFilters(prev => ({ ...prev, role: 'service_user' }))}
          color="bg-transparent text-primary"
          borderColor="border-primary"
          textColor="text-primary"
        />
        <SummaryCard
          title="Admins"
          count={adminsCount}
          icon={<Shield className="h-8 w-8" />}
          onClick={() => setFilters(prev => ({ ...prev, role: 'admin' }))}
          color="bg-transparent text-gray-500"
          borderColor="border-gray-500"
          textColor="text-gray-500"
        />
      </div>

      {/* Filters and Table */}
      <ManagementHeader
        totalUsers={pagination?.total || 0}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={filters}
        onFiltersChange={setFilters}
        onAddUser={() => setShowAddUserModal(true)}
        title={filters.role === 'admin' ? 'All Admins' : filters.role === 'service_user' ? 'All Service Users' : undefined}
      />

      {/* Users Table */}
      <div className="card">
        {
          error ? (
            <div className="p-8 text-center text-error">Error loading users</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Verification</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead> </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={6}>
                      <LoadingLogo />
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredUsers.map((user) => (
                    <TableRow key={user.id} onClick={() => handleRowClick(user)}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar
                            {...getNameParts(user.name)}
                            photoUrl={user.avatar}
                            size="md"
                          />
                          <div>
                            <p className="font-medium text-text-paragraph-light dark:text-text-paragraph-dark">
                              {user.name}
                            </p>
                            <p className="text-sm text-text-sub-light dark:text-text-sub-dark">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <RoleBadge role={user.role} />
                      </TableCell>
                      <TableCell>
                        <StatusChip status={user.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span className={`text-xs ${user.emailverified ? 'text-green-600' : 'text-red-600'}`}>
                            {user.emailverified ? '✓' : '✗'} Email
                          </span>
                          <span className={`text-xs ${user.phoneverified ? 'text-green-600' : 'text-red-600'}`}>
                            {user.phoneverified ? '✓' : '✗'} Phone
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-text-sub-light dark:text-text-sub-dark">
                        {formatDate(user.createdAt)}
                      </TableCell>
                      <TableCell>
                        <UserActionsDropdown 
                          user_id={user.id} 
                          name={user.name} 
                          active={user.status === 'active'}
                          isAdmin={user.role === USER_ROLES.ADMIN}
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
        pagination={pagination || null}
        currentCount={users.length}
        currentPage={page}
        currentLimit={limit}
        onPageChange={setPage}
        onLimitChange={handleLimitChange}
      />

      <AddUserModal
        isOpen={showAddUserModal}
        onClose={() => setShowAddUserModal(false)}
      />


    </div>
  );
};

export default UserManagementPage;
