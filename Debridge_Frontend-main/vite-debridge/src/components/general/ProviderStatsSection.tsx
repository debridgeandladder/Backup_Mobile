import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useProviderStats, useProviderById } from '@/hooks';

interface ProviderStatsSectionProps {
  providerId: string;
}

type DurationOption = { value: 'week' | 'month' | 'all'; label: string };

const durationOptions: DurationOption[] = [
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
  { value: 'all', label: 'All Time' },
];

const ProviderStatsSection: React.FC<ProviderStatsSectionProps> = ({ providerId }) => {
  const [selectedDuration, setSelectedDuration] = useState<'week' | 'month' | 'all'>('week');

  const { data: providerData } = useProviderById(providerId);

  const stats = useProviderStats(selectedDuration, providerId, providerData?.completed_jobs);

  const donutData = useMemo(() => [
    { name: 'Converted', value: stats.conversionRate, color: '#6C5CE7' },
    { name: 'Others', value: 100 - stats.conversionRate, color: '#E0E0E0' },
  ], [stats.conversionRate]);

  return (
    <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-sm font-medium text-text-heading-light dark:text-text-heading-dark">Provider Stats</h4>
        <select
          value={selectedDuration}
          onChange={(e) => setSelectedDuration(e.target.value as 'week' | 'month' | 'all')}
          className="text-xs border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700"
        >
          {durationOptions.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center justify-center mb-4">
        <ResponsiveContainer width={200} height={200}>
          <PieChart>
            <Pie
              data={donutData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              animationBegin={0}
              animationDuration={1000}
            >
              {donutData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-center space-x-4 mb-4">
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 rounded-full bg-purple-600"></div>
          <span className="text-xs text-text-sub-light dark:text-text-sub-dark">Converted</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <span className="text-xs text-text-sub-light dark:text-text-sub-dark">Others</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Conversion Rate</p>
          <p className="text-lg font-bold text-primary">{stats.conversionRate.toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Total Leads</p>
          <p className="text-lg text-text-heading-light dark:text-text-heading-dark">{stats.totalLeads}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Converted Leads</p>
          <p className="text-lg text-text-heading-light dark:text-text-heading-dark">{stats.convertedLeads}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Total Jobs Completed</p>
          <p className="text-lg text-text-heading-light dark:text-text-heading-dark">{stats.jobsCompleted}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Completion Rate</p>
          <p className="text-lg font-bold text-primary">{stats.completionRate.toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Avg. Response Time</p>
          <p className="text-lg text-text-heading-light dark:text-text-heading-dark">{Math.round(stats.avgResponseTime / 60000)} mins</p>
        </div>
      </div>
    </div>
  );
};

export default ProviderStatsSection;

