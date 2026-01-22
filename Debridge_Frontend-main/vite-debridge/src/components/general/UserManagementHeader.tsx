import React, { useState } from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import Popover from '@/components/ui/Popover';

interface UserFilters {
  role?: string;
  status?: string;
  verifiedOnly?: boolean;
}

interface UserManagementHeaderProps {
  totalUsers: number;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filters: UserFilters;
  onFiltersChange: (filters: UserFilters) => void;
  onAddUser: () => void;
  title?: string;
}

const ManagementHeader: React.FC<UserManagementHeaderProps> = ({
  totalUsers,
  searchTerm,
  onSearchChange,
  filters,
  onFiltersChange,
  onAddUser,
  title = '',
}) => {

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const handleFilterChange = (key: keyof UserFilters, value: unknown) => {
    const newFilters = { ...filters, [key]: value };
    // Remove empty values
    Object.keys(newFilters).forEach(k => {
      if (newFilters[k as keyof UserFilters] === '' || newFilters[k as keyof UserFilters] === undefined) {
        delete newFilters[k as keyof UserFilters];
      }
    });
    onFiltersChange(newFilters);
  };

  const [filtersOpened, setFiltersOpened] = useState(false)
  return (
    <Card className="p-6">
      {/* Left Section */}
      {title && (
        <div>
          <h2 className="text-xl mb-2 font-semibold text-gray-600 dark:text-gray-100">
            {title}
          </h2>
        </div>
      )}

      {/* Right Section */}
      <div className="flex gap-2 max-md:flex-col flex-1 min-w-md items-center ">
        {/* Search Bar */}
        <div className="relative flex-1 w-full ">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 pr-4 w-full py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        {/* Filters Button */}
        <Popover
          placement="bottom"
          className="max-md:w-full"
          triggerClassName="w-full"
          opened={filtersOpened}
          trigger={
            <Button
              variant="ghost"
              className="flex w-full items-center space-x-2 relative"
              onClick={() => setFiltersOpened(o => !o)}
            >
              <Filter className="h-4 w-4" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
              {activeFilterCount > 0 && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full"></div>
              )}
            </Button>
          }
        >
          <div className="w-80 p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Filters</h3>
            </div>

            <div className="space-y-4">
              {/* Role Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Role
                </label>
                <select
                  value={filters.role || ''}
                  onChange={(e) => handleFilterChange('role', e.target.value || undefined)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All Roles</option>
                   <option value="service_user">Service User</option>
                  <option value="service_provider">Service Provider</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Status
                </label>
                <select
                  value={filters.status || ''}
                  onChange={(e) => handleFilterChange('status', e.target.value || undefined)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              {/* Verified Filter */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="emailVerified"
                  checked={filters.verifiedOnly}
                  onChange={(e) => handleFilterChange('verifiedOnly', e.target.checked || undefined)}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
                <label htmlFor="emailVerified" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                  Verified Only
                </label>
              </div>

            </div>
          </div>
        </Popover>

        {/* Add User Button        
        <Button onClick={onAddUser} className="flex max-md:w-full items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add User</span>
        </Button>
  */}

      </div >
    </Card >
  );
};

export default ManagementHeader;
