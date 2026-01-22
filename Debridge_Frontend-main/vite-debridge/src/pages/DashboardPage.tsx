import React from 'react';
import { Users, FileText, CreditCard, DollarSign, TrendingUp, Activity } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import { LoadingSpinner } from '@/components/ui';
import { RevenueChart } from '@/components/shared';
import { useDashboardStats, useRevenueChartData, useDashboardActivity } from '@/hooks';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  change?: string;
  color: string;
  isLoading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, change, color, isLoading = false }) => (
  <div className="card p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-text-sub-light dark:text-text-sub-dark text-sm">{title}</p>
        {isLoading ? (
          <div className="mt-2">
            <LoadingSpinner />
          </div>
        ) : (
          <>
            <p className="text-2xl font-display font-bold text-text-heading-light dark:text-text-heading-dark">
              {value}
            </p>
            {change && (
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-success mr-1" />
                <span className="text-success text-sm font-medium">{change}</span>
              </div>
            )}
          </>
        )}
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
    </div>
  </div>
);

interface ActivityItemProps {
  activity: {
    id: string;
    description: string;
    timestamp: Date;
  };
}

const ActivityItem: React.FC<ActivityItemProps> = ({ activity }) => (
  <div className="flex items-start space-x-3">
    <div className="flex-shrink-0">
      <Activity className="h-5 w-5 text-primary" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm text-text-paragraph-light dark:text-text-paragraph-dark">
        {activity.description}
      </p>
      <p className="text-xs text-text-sub-light dark:text-text-sub-dark">
        {formatDate(activity.timestamp)}
      </p>
    </div>
  </div>
);

export const DashboardPage: React.FC = () => {
  const { stats, isLoading: statsLoading } = useDashboardStats();
  const { data: chartData, isLoading: chartLoading } = useRevenueChartData();
  const { data: activities, isLoading: activitiesLoading } = useDashboardActivity();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-text-heading-light dark:text-text-heading-dark">
          Dashboard
        </h1>
        <p className="text-text-sub-light dark:text-text-sub-dark mt-2">
          Welcome back! Here's what's happening with your platform today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={stats?.totalUsers.toLocaleString() || '0'}
          icon={Users}
          change="+12.5%"
          color="bg-primary"
          isLoading={statsLoading}
        />
        <StatCard
          title="Active Leads"
          value={stats?.totalLeads || '0'}
          icon={FileText}
          change="+8.2%"
          color="bg-blue-500"
          isLoading={statsLoading}
        />
        <StatCard
          title="Active Providers"
          value={stats?.activeProviders || '0'}
          icon={CreditCard}
          change="+5.7%"
          color="bg-purple-500"
          isLoading={statsLoading}
        />
        <StatCard
          title="Monthly Revenue"
          value={formatCurrency(stats?.revenueMonth || 0)}
          icon={DollarSign}
          change="+23.1%"
          color="bg-green-500"
          isLoading={statsLoading}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="card p-6">
          <h3 className="text-lg font-display font-semibold text-text-heading-light dark:text-text-heading-dark mb-4">
            Revenue Trend
          </h3>
          <RevenueChart data={chartData || []} isLoading={chartLoading} />
        </div>

        {/* Recent Activity */}
        <div className="card p-6">
          <h3 className="text-lg font-display font-semibold text-text-heading-light dark:text-text-heading-dark mb-4">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {activitiesLoading ? (
              <div className="flex items-center justify-center py-8">
                <LoadingSpinner />
              </div>
            ) : activities && activities.length > 0 ? (
              activities.map((activity) => (
                <ActivityItem key={activity.id} activity={activity} />
              ))
            ) : (
              <p className="text-text-sub-light dark:text-text-sub-dark text-center py-8">
                No recent activity available
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 text-center">
          <h4 className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Today's Revenue</h4>
          {statsLoading ? (
            <div className="mt-2">
              <LoadingSpinner />
            </div>
          ) : (
            <p className="text-2xl font-display font-bold text-text-heading-light dark:text-text-heading-dark mt-2">
              {formatCurrency(stats?.revenueToday || 0)}
            </p>
          )}
        </div>
        <div className="card p-6 text-center">
          <h4 className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">This Week</h4>
          {statsLoading ? (
            <div className="mt-2">
              <LoadingSpinner />
            </div>
          ) : (
            <p className="text-2xl font-display font-bold text-text-heading-light dark:text-text-heading-dark mt-2">
              {formatCurrency(stats?.revenueWeek || 0)}
            </p>
          )}
        </div>
        <div className="card p-6 text-center">
          <h4 className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Total Transactions</h4>
          {statsLoading ? (
            <div className="mt-2">
              <LoadingSpinner />
            </div>
          ) : (
            <p className="text-2xl font-display font-bold text-text-heading-light dark:text-text-heading-dark mt-2">
              {stats?.totalTransactions.toLocaleString() || '0'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
