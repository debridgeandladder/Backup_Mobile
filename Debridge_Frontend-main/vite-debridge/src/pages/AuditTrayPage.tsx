import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useUsers } from '@/hooks/useUsers';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  RoleBadge,
  LoadingLogo,
  Avatar,
  PageHeader,
  PaginationControl,
  Button,
  Card,
} from '@/components/ui';
import { ITEMS_PER_PAGE, ROUTES } from '@/constants';
import { UserRole } from '@/types';

export const AuditTrayPage: React.FC = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{
    role?: string;
  }>({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(ITEMS_PER_PAGE);

  const { users, pagination, isLoading, error } = useUsers({
    page,
    limit,
    role: filters.role as UserRole,
    searchQuery: searchTerm,
  });

  const filteredUsers = users;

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

  const handleViewActivity = (userId: string) => {
    navigate(ROUTES.USER_AUDIT_LOGS(userId));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Audit Tray"
        description="View audit logs and activity for all users"
      />

      {/* Filters and Search */}
      <Card className="p-6">
        <div className="flex gap-2 max-md:flex-col flex-1 min-w-md items-center">
          {/* Search Bar */}
          <div className="relative flex-1 w-full">
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-4 pr-4 w-full py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Role Filter */}
          <select
            value={filters.role || ''}
            onChange={(e) => setFilters(prev => ({ 
              ...prev, 
              role: e.target.value || undefined 
            }))}
            className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="service_user">Service User</option>
            <option value="service_provider">Service Provider</option>
          </select>
        </div>
      </Card>

      {/* Users Table */}
      <div className="card">
        {error ? (
          <div className="p-8 text-center text-error">
            Error loading users
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={3}>
                    <LoadingLogo />
                  </TableCell>
                </TableRow>
              ) : filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center text-text-paragraph-light dark:text-text-paragraph-dark">
                    No users found
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsers.map((user) => (
                  <TableRow key={user.id}>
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
                    <TableCell className="text-right">
                      <Button
                        onClick={() => handleViewActivity(user.id)}
                        variant="secondary"
                        className="flex items-center space-x-2 ml-auto"
                      >
                        <span>View Activity</span>
                        <ChevronRight className="h-4 w-4" />
                      </Button>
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
        currentCount={filteredUsers.length}
        currentPage={page}
        currentLimit={limit}
        onPageChange={setPage}
        onLimitChange={handleLimitChange}
      />
    </div>
  );
};

export default AuditTrayPage;
