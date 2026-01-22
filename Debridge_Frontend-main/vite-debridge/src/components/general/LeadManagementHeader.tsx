import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import Popover from '@/components/ui/Popover';
import { LeadFilters, ServiceTag } from '@/types';

interface LeadManagementHeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filters: LeadFilters;
  onFiltersChange: (filters: LeadFilters) => void;
  serviceTags: ServiceTag[];
}

const LeadManagementHeader: React.FC<LeadManagementHeaderProps> = ({
  searchTerm,
  onSearchChange,
  filters,
  onFiltersChange,
  serviceTags,
}) => {
  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const handleFilterChange = (key: keyof LeadFilters, value: unknown) => {
    const newFilters = { ...filters, [key]: value };
    // Remove empty values
    Object.keys(newFilters).forEach(k => {
      if (newFilters[k as keyof LeadFilters] === '' || newFilters[k as keyof LeadFilters] === undefined) {
        delete newFilters[k as keyof LeadFilters];
      }
    });
    onFiltersChange(newFilters);
  };

  const [filtersOpened, setFiltersOpened] = useState(false);

  return (
    <Card className="p-6">
      <div className="flex gap-2 max-md:flex-col flex-1 min-w-md items-center">
        {/* Search Bar */}
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search leads by description or location..."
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
                  <option value="open">Open</option>
                  <option value="purchased">Purchased</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="expired">Expired</option>
                  <option value="awarded">Awarded</option>
                </select>
              </div>

              {/* Service Tag Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Service Tag
                </label>
                <select
                  value={filters.service_tag_id || ''}
                  onChange={(e) => handleFilterChange('service_tag_id', e.target.value || undefined)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All Tags</option>
                  {serviceTags.map((tag) => (
                    <option key={tag.id} value={tag.id}>
                      {tag.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </Popover>
      </div>
    </Card>
  );
};

export default LeadManagementHeader;